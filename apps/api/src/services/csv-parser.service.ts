import fs from 'fs';
import { parse } from 'csv-parse';
import { User } from '../models/user.model';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';



export interface MemberImportRow {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    authorize_net_customer_id?: string;
    membership_type?: string;
    [key: string]: any;
}

export interface ImportResult {
    success: boolean;
    message: string;
    totalRows: number;
    successful: number;
    failed: number;
    errors: Array<{ row: number; error: string; data?: any }>;
    duplicates: Array<{ row: number; email: string }>;
    insertedCount: number;
}

export class CSVParseService {
    static async parseCSV(filePath: string): Promise<MemberImportRow[]> {
        return new Promise((resolve, reject) => {
            const results: MemberImportRow[] = [];

            fs.createReadStream(filePath)
                .pipe(parse({
                    columns: true,
                    skip_empty_lines: true,
                    trim: true
                }))
                .on('data', (row) => {
                    results.push(row);
                })
                .on('error', (error) => {
                    reject(error);
                })
                .on('end', () => {
                    resolve(results);
                });
        });
    }


    static async validateOnly(
        filePath: string,
        gymId: string
    ): Promise<ImportResult> {
        const result: ImportResult = {
            success: true,
            message: '',
            totalRows: 0,
            successful: 0,
            failed: 0,
            errors: [],
            duplicates: [],
            insertedCount: 0
        };

        try {
            // Parse CSV
            const data = await this.parseCSV(filePath);
            result.totalRows = data.length;

            // Validate rows and check for file-level duplicates
            const validRows: MemberImportRow[] = [];
            const fileEmailSet = new Set<string>();
            const emailsToCheck: string[] = [];

            for (let i = 0; i < data.length; i++) {
                const row = data[i];
                const validation = this.validateRow(row, i);

                if (!validation.valid) {
                    result.failed++;
                    result.errors.push({
                        row: i + 2,
                        error: validation.errors.join(', '),
                        data: row
                    });
                    continue;
                }

                const email = row.email.trim().toLowerCase();

                // Check for duplicates WITHIN the CSV file
                if (fileEmailSet.has(email)) {
                    result.failed++;
                    result.duplicates.push({
                        row: i + 2,
                        email: email
                    });
                    continue;
                }

                fileEmailSet.add(email);
                validRows.push(row);
                emailsToCheck.push(email);
            }

            // 🔍 DEBUG LOGS
            console.log('🔍 Validation - Emails to check:', emailsToCheck);
            console.log('🔍 Validation - GymId:', gymId);

            // Check for duplicates in database
            const existingUsers = await User.find({
                email: { $in: emailsToCheck }
            }).select('email');

            console.log('🔍 Validation - Existing users found:', existingUsers.length);

            const existingEmailsSet = new Set(
                existingUsers.map(u => u.email.toLowerCase())
            );
            console.log('🔍 Validation - Existing emails set:', Array.from(existingEmailsSet));

            // Count DB duplicates
            let dbDuplicateCount = 0;
            for (let i = 0; i < emailsToCheck.length; i++) {
                const email = emailsToCheck[i];
                if (existingEmailsSet.has(email)) {
                    dbDuplicateCount++;
                    result.duplicates.push({
                        row: i + 2,
                        email: email
                    });
                }
            }

            // Valid rows that are not in DB
            const validNonDuplicateCount = emailsToCheck.length - dbDuplicateCount;

            result.successful = validNonDuplicateCount;
            result.message = `Validation completed: ${validNonDuplicateCount} can be imported, ${dbDuplicateCount} duplicates in DB, ${result.failed} invalid rows`;

            console.log('🔍 Validation - Can import:', validNonDuplicateCount);
            console.log('🔍 Validation - DB duplicates:', dbDuplicateCount);

        } catch (error: any) {
            console.error('❌ Validation error:', error);
            result.success = false;
            result.message = error.message;
        }

        return result;
    }

    static validateRow(row: MemberImportRow, index: number): { valid: boolean; errors: string[] } {
        const errors: string[] = [];

        // Required fields
        if (!row.firstName?.trim()) errors.push('First name is required');
        if (!row.lastName?.trim()) errors.push('Last name is required');
        if (!row.email?.trim()) errors.push('Email is required');

        // Email validation
        if (row.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) {
            errors.push('Invalid email format');
        }

        // Phone validation (optional)
        if (row.phone && !/^[\d\s\-\(\)]+$/.test(row.phone)) {
            errors.push('Invalid phone format');
        }

        return {
            valid: errors.length === 0,
            errors
        };
    }

    static async processImport(
        filePath: string,
        gymId: string,
        createdBy: string
    ): Promise<ImportResult> {
        const result: ImportResult = {
            success: true,
            message: '',
            totalRows: 0,
            successful: 0,
            failed: 0,
            errors: [],
            duplicates: [],
            insertedCount: 0
        };

        try {
            // Parse CSV
            const data = await this.parseCSV(filePath);
            result.totalRows = data.length;

            console.log('📦 Import - Total rows:', data.length);
            console.log('📦 Import - GymId:', gymId);

            // Validate rows and check for file-level duplicates
            const validRows: MemberImportRow[] = [];
            const fileEmailSet = new Set<string>();
            const emailsToCheck: string[] = [];

            for (let i = 0; i < data.length; i++) {
                const row = data[i];
                const validation = this.validateRow(row, i);

                if (!validation.valid) {
                    result.failed++;
                    result.errors.push({
                        row: i + 2,
                        error: validation.errors.join(', '),
                        data: row
                    });
                    continue;
                }

                const email = row.email.trim().toLowerCase();

                // Check for duplicates WITHIN the CSV file
                if (fileEmailSet.has(email)) {
                    result.failed++;
                    result.duplicates.push({
                        row: i + 2,
                        email: email
                    });
                    continue;
                }

                fileEmailSet.add(email);
                validRows.push(row);
                emailsToCheck.push(email);
            }
            console.log('📦 Import - Valid rows:', validRows.length);
            console.log('📦 Import - Emails to check:', emailsToCheck);

            // Check for duplicates in database (single query)
            const existingUsers = await User.find({
                email: { $in: emailsToCheck }
            }).select('email');

            console.log('📦 Import - Existing users found:', existingUsers.length);

            const existingEmailsSet = new Set(
                existingUsers.map(u => u.email.toLowerCase())
            );

            // Prepare documents for insertion
            const usersToInsert: any[] = [];
            let dbDuplicateCount = 0;
            // console.log("Users to insert:", usersToInsert.length);
            // console.log("Result successful count:", result.successful);


            for (let i = 0; i < validRows.length; i++) {
                const row = validRows[i];
                const email = row.email.trim().toLowerCase();

                if (existingEmailsSet.has(email)) {
                    dbDuplicateCount++;
                    result.duplicates.push({
                        row: i + 2,
                        email: email
                    });
                    continue;
                }
                const hashedPassword = await bcrypt.hash("Temp@123", 10); // Default password
                usersToInsert.push({
                    firstName: row.firstName.trim(),
                    lastName: row.lastName.trim(),
                    email: email,
                    password: hashedPassword, // ✅ Add this line
                    phone: row.phone?.trim() || '',
                    role: 'MEMBER',
                    isActive: true,
                    gymId: new mongoose.Types.ObjectId(gymId),
                    // gymId: gymId,
                    authorizeNetCustomerId: row.authorize_net_customer_id?.trim(),
                    membershipType: row.membership_type?.trim(),
                    createdBy: new mongoose.Types.ObjectId(createdBy),
                    createdAt: new Date()
                });

                result.successful++;
            }

            console.log('📦 Import - DB duplicates:', dbDuplicateCount);
            console.log('📦 Import - Users to insert:', usersToInsert.length);


            // Bulk insert all valid users (single DB operation)
            if (usersToInsert.length > 0) {
                const inserted = await User.insertMany(usersToInsert);
                result.insertedCount = inserted.length;
                console.log('📦 Import - Inserted:', inserted.length);
            }

            result.failed = result.errors.length + dbDuplicateCount;
            result.message = `Import completed: ${result.insertedCount} inserted, ${dbDuplicateCount} duplicates, ${result.errors.length} invalid`;

        } catch (error: any) {
            console.error('❌ Import error:', error);
            result.success = false;
            result.message = error.message;
        } finally {
            // Always clean up the uploaded file
            try {
                fs.unlinkSync(filePath);
                console.log('✅ Temp file deleted:', filePath);
            } catch (cleanupError) {
                console.error('❌ Failed to delete temp file:', cleanupError);
            }
        }

        return result;
    }
}