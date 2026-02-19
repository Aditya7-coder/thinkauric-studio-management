import { Request, Response } from "express";
import { CSVParseService } from "../services/csv-parser.service";
import fs from 'fs';

interface AuthRequest extends Request {
    user?: {
        id: string;
        role: string;
        email: string;
        gymId?: string;
    };
}

// export const importMembers = async (req: AuthRequest, res: Response) => {
//     let filePath: string | undefined;

//     try {
//         if (!req.file) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'No file uploaded'
//             });
//         }

//         filePath = req.file.path;

//         // 🔴 CHANGE 1: Get gymId from user object instead of body
//         const gymId = req.user?.gymId || req.body.gymId || 'default';

//         // 🔴 CHANGE 2: Add debug log
//         console.log('📦 Import - Using gymId:', gymId);


//         const createdBy = req.user?.id || 'system';

//         // ✅ Service handles everything: parse, validate, insert, cleanup
//         const result = await CSVParseService.processImport(filePath, gymId, createdBy);

//         // ✅ File is already deleted by service, no need to clean again
//         filePath = undefined;


//         // 🔴 CHANGE 3: Better status code based on result
//         const statusCode = result.insertedCount > 0 ? 200 : 400;

//         res.status(statusCode).json({
//             success: result.insertedCount > 0,
//             message: result.message,
//             result
//         });

//     } catch (error: any) {
//         console.error('Import error:', error);

//         // ✅ Clean up only if service didn't
//         if (filePath && fs.existsSync(filePath)) {
//             try {
//                 fs.unlinkSync(filePath);
//             } catch (cleanupError) {
//                 console.error('Failed to delete temp file:', cleanupError);
//             }
//         }

//         res.status(500).json({
//             success: false,
//             message: error.message || 'Import failed'
//         });
//     }
// };

// export const validateImport = async (req: AuthRequest, res: Response) => {
//     let filePath: string | undefined;

//     try {
//         if (!req.file) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'No file uploaded'
//             });
//         }

//         filePath = req.file.path;
//         // const gymId = req.body.gymId || 'default';
//         const gymId = "677777777777777777777777";

//         // gymId = req.user?.gymId;


//         // ✅ New method that only validates, does NOT insert
//         const result = await CSVParseService.validateOnly(filePath, gymId);

//         // ✅ Clean up file
//         if (fs.existsSync(filePath)) {
//             fs.unlinkSync(filePath);
//             filePath = undefined;
//         }

//         // res.json({
//         //     success: true,
//         //     result
//         // });

//         res.status(result.success ? 200 : 400).json({
//             result
//         });


//     } catch (error: any) {
//         console.error('Validation error:', error);

//         if (filePath && fs.existsSync(filePath)) {
//             try {
//                 fs.unlinkSync(filePath);
//             } catch (cleanupError) {
//                 console.error('Failed to delete temp file:', cleanupError);
//             }
//         }

//         res.status(500).json({
//             success: false,
//             message: error.message || 'Validation failed'
//         });
//     }
// };





export const validateImport = async (req: AuthRequest, res: Response) => {
    let filePath: string | undefined;

    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No file uploaded'
            });
        }

        filePath = req.file.path;

        // 🔴 FIX: Pehle user se gymId lo, agar nahi to hardcoded use karo
        const gymId = req.user?.gymId || "677777777777777777777777";

        console.log('🔍 Validation - Using gymId:', gymId);

        const result = await CSVParseService.validateOnly(filePath, gymId);

        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            filePath = undefined;
        }

        res.status(result.success ? 200 : 400).json({
            success: result.success,
            result
        });

    } catch (error: any) {
        console.error('Validation error:', error);

        if (filePath && fs.existsSync(filePath)) {
            try {
                fs.unlinkSync(filePath);
            } catch (cleanupError) {
                console.error('Failed to delete temp file:', cleanupError);
            }
        }

        res.status(500).json({
            success: false,
            message: error.message || 'Validation failed'
        });
    }
};

export const importMembers = async (req: AuthRequest, res: Response) => {
    let filePath: string | undefined;

    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No file uploaded'
            });
        }

        filePath = req.file.path;

        // 🔴 FIX: Same logic as validation - consistent!
        const gymId = req.user?.gymId || "677777777777777777777777";
        const createdBy = req.user?.id || 'system';

        console.log('📦 Import - Using gymId:', gymId);

        const result = await CSVParseService.processImport(filePath, gymId, createdBy);
        filePath = undefined;

        const statusCode = result.insertedCount > 0 ? 200 : 400;

        res.status(statusCode).json({
            success: result.insertedCount > 0,
            message: result.message,
            result
        });

    } catch (error: any) {
        console.error('Import error:', error);

        if (filePath && fs.existsSync(filePath)) {
            try {
                fs.unlinkSync(filePath);
            } catch (cleanupError) {
                console.error('Failed to delete temp file:', cleanupError);
            }
        }

        res.status(500).json({
            success: false,
            message: error.message || 'Import failed'
        });
    }
};