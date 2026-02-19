'use client';

import { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
    Upload,
    Download,
    AlertCircle,
    FileText,
    Loader2,
    Info,
    CheckCircle2,
    XCircle
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface ImportResult {
    success: boolean;
    message: string;
    totalRows: number;
    successful: number;
    failed: number;
    errors: Array<{ row: number; error: string; data?: any }>;
    duplicates: Array<{ row: number; email: string }>;
    insertedCount: number;
}

export default function ImportPage() {
    const { user, logout } = useAuth();
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [validating, setValidating] = useState(false);
    const [result, setResult] = useState<ImportResult | null>(null);
    const [preview, setPreview] = useState<any[]>([]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            if (!selectedFile.name.endsWith('.csv')) {
                toast.error('Please select a CSV file');
                return;
            }
            setFile(selectedFile);
            setResult(null);

            // Read preview (first 5 rows)
            const reader = new FileReader();
            reader.onload = (e) => {
                const text = e.target?.result as string;
                const rows = text.split('\n').slice(0, 6);
                const headers = rows[0].split(',');
                const data = rows.slice(1).map(row => {
                    const values = row.split(',');
                    return headers.reduce((obj: any, header, i) => {
                        obj[header.trim()] = values[i]?.trim();
                        return obj;
                    }, {});
                });
                setPreview(data);
            };
            reader.readAsText(selectedFile);
        }
    };

    const handleValidate = async () => {
        if (!file) return;

        setValidating(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/import/members/validate`,
                {
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    },
                    body: formData
                }
            );

            const data = await response.json();
            if (data.success) {
                setResult(data.result);
                toast.success('Validation complete');
            } else {
                toast.error(data.message || 'Validation failed');
            }
        } catch (error) {
            toast.error('Failed to validate file');
        } finally {
            setValidating(false);
        }
    };

    const handleImport = async () => {
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/import/members`,
                {
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    },
                    body: formData
                }
            );

            const data = await response.json();
            if (data.success) {
                setResult(data.result);
                toast.success('Import completed successfully');
            } else {
                toast.error(data.message || 'Import failed');
            }
        } catch (error) {
            toast.error('Failed to import file');
        } finally {
            setUploading(false);
        }
    };

    const downloadSampleCSV = () => {
        const headers = ['firstName', 'lastName', 'email', 'phone', 'authorize_net_customer_id', 'membership_type'];
        const sampleData = [
            ['John', 'Smith', 'john@example.com', '555-1234', 'CUST_12345', 'Monthly'],
            ['Sarah', 'Johnson', 'sarah@example.com', '555-5678', '', 'Annual'],
            ['Mike', 'Williams', 'mike@example.com', '555-9012', 'CUST_67890', 'Monthly']
        ];

        const csvContent = [
            headers.join(','),
            ...sampleData.map(row => row.join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'sample-members.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    };

    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    return (
        // <AppLayout
        //     title="Import Members"
        //     userEmail={user?.email || ''}
        //     role={user?.role || ''}
        //     onLogout={handleLogout}
        // >
        <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white">Import Members</h1>
                    <p className="text-gray-400 mt-1 text-sm md:text-base">
                        Bulk import members using a CSV file
                    </p>
                </div>
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={downloadSampleCSV}
                                className="text-gray-300 hover:text-white hover:bg-gray-800"
                            >
                                <Download className="h-4 w-4 mr-2" />
                                Sample CSV
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Download template format</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>

            {/* Info Box */}
            <Alert className="bg-blue-600/10 border-blue-700/30">
                <Info className="h-4 w-4 text-blue-400" />
                <AlertDescription className="text-blue-300 text-sm">
                    CSV must contain: <span className="text-white font-medium">firstName, lastName, email</span> (required).<br />
                    Optional: <span className="text-gray-300">phone, authorize_net_customer_id, membership_type</span>
                </AlertDescription>
            </Alert>

            {/* Upload Card */}
            <Card className="bg-gray-800/30 border-gray-700">
                <CardContent className="pt-6">
                    <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-blue-700/50 transition-colors">
                        <input
                            type="file"
                            accept=".csv"
                            onChange={handleFileChange}
                            className="hidden"
                            id="file-upload"
                        />
                        <label
                            htmlFor="file-upload"
                            className="cursor-pointer flex flex-col items-center"
                        >
                            <Upload className="h-12 w-12 text-gray-500 mb-4" />
                            <span className="text-white font-medium mb-2">
                                Click to upload or drag and drop
                            </span>
                            <span className="text-sm text-gray-400">
                                CSV files only (max 5MB)
                            </span>
                            {file && (
                                <div className="mt-4 flex items-center gap-2 text-blue-400">
                                    <FileText className="h-4 w-4" />
                                    <span>{file.name}</span>
                                </div>
                            )}
                        </label>
                    </div>

                    {file && (
                        <div className="flex gap-3 mt-4">
                            <Button
                                onClick={handleValidate}
                                disabled={validating || uploading}
                                className="bg-blue-600 hover:bg-blue-700"
                            >
                                {validating ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Validating...
                                    </>
                                ) : (
                                    'Validate File'
                                )}
                            </Button>
                            <Button
                                onClick={handleImport}
                                disabled={validating || uploading || (result?.failed ?? 0) > 0}
                                className="bg-green-600 hover:bg-green-700"
                            >
                                {uploading ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Importing...
                                    </>
                                ) : (
                                    'Import Members'
                                )}
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Preview */}
            {preview.length > 0 && (
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-white text-lg">Preview (First 5 rows)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow className="border-gray-700">
                                        {Object.keys(preview[0] || {}).map((key) => (
                                            <TableHead key={key} className="text-gray-400 text-xs">
                                                {key}
                                            </TableHead>
                                        ))}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {preview.map((row, i) => (
                                        <TableRow key={i} className="border-gray-700">
                                            {Object.values(row).map((val: any, j) => (
                                                <TableCell key={j} className="text-gray-300 text-sm">
                                                    {val || '-'}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Results */}
            {result && (
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-white text-lg flex items-center gap-2">
                            Import Results
                            {result.insertedCount > 0 ? (
                                <Badge className="bg-green-600/20 text-green-400 border-green-700">Success</Badge>
                            ) : result.failed > 0 ? (
                                <Badge className="bg-red-600/20 text-red-400 border-red-700">Failed</Badge>
                            ) : (
                                <Badge className="bg-yellow-600/20 text-yellow-400 border-yellow-700">No Changes</Badge>
                            )}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Stats Cards */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <div className="bg-gray-900/50 p-3 rounded-lg">
                                <p className="text-xs text-gray-400">Total Rows</p>
                                <p className="text-xl font-bold text-white">{result.totalRows}</p>
                            </div>
                            <div className="bg-gray-900/50 p-3 rounded-lg">
                                <p className="text-xs text-gray-400">Inserted</p>
                                <p className="text-xl font-bold text-green-400">{result.insertedCount || 0}</p>
                            </div>
                            <div className="bg-gray-900/50 p-3 rounded-lg">
                                <p className="text-xs text-gray-400">Failed</p>
                                <p className="text-xl font-bold text-red-400">{result.failed}</p>
                            </div>
                            <div className="bg-gray-900/50 p-3 rounded-lg">
                                <p className="text-xs text-gray-400">Duplicates</p>
                                <p className="text-xl font-bold text-yellow-400">{result.duplicates.length}</p>
                            </div>
                        </div>


                        {/* Status Message */}
                        {result.insertedCount === 0 && result.totalRows > 0 && (
                            <Alert className="bg-yellow-600/10 border-yellow-700/30">
                                <AlertCircle className="h-4 w-4 text-yellow-400" />
                                <AlertDescription className="text-yellow-300">
                                    No new members were imported. All emails already exist in database.
                                </AlertDescription>
                            </Alert>
                        )}



                        {/* Success Summary */}
                        {result.insertedCount > 0 && (
                            <Alert className="bg-green-600/10 border-green-700/30">
                                <CheckCircle2 className="h-4 w-4 text-green-400" />
                                <AlertDescription className="text-green-300">
                                    ✅ {result.insertedCount} members imported successfully
                                </AlertDescription>
                            </Alert>
                        )}

                        {/* Errors */}
                        {result.errors.length > 0 && (
                            <div>
                                <h3 className="text-white font-medium mb-2 flex items-center gap-2">
                                    <XCircle className="h-4 w-4 text-red-400" />
                                    Errors
                                </h3>
                                <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                                    {result.errors.map((err, i) => (
                                        <Alert key={i} variant="destructive" className="bg-red-900/20 border-red-800 py-2">
                                            <AlertCircle className="h-3 w-3" />
                                            <AlertDescription className="text-xs">
                                                Row {err.row}: {err.error}
                                            </AlertDescription>
                                        </Alert>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Duplicates */}
                        {result.duplicates.length > 0 && (
                            <div>
                                <h3 className="text-white font-medium mb-2 flex items-center gap-2">
                                    <AlertCircle className="h-4 w-4 text-yellow-400" />
                                    Duplicates
                                </h3>
                                <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                                    {result.duplicates.map((dup, i) => (
                                        <Alert key={i} className="bg-yellow-900/20 border-yellow-800 py-2">
                                            <AlertCircle className="h-3 w-3 text-yellow-400" />
                                            <AlertDescription className="text-xs text-yellow-400">
                                                Row {dup.row}: Email {dup.email} already exists
                                            </AlertDescription>
                                        </Alert>
                                    ))}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>

    );
}