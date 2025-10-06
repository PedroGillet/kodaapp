export declare const FOR_AI__createFileDataPart__FOR_AI: (fileBuffer: any, fileMimeType: string) => {
    inlineData: {
        mimeType: string;
        data: any;
    };
};
export declare const AI_AnalizeDocuments: (docsBuffers: any[]) => Promise<{
    success: boolean;
    parsedAIResult: any;
    error?: never;
} | {
    success: boolean;
    error: unknown;
    parsedAIResult?: never;
}>;
export declare const GetInfoAboutImageDocument: (fileBuffer: any, fileMimeType: string) => Promise<{
    success: boolean;
    parsedAIResult: any;
    error?: never;
} | {
    success: boolean;
    error: unknown;
    parsedAIResult?: never;
}>;
//# sourceMappingURL=analize.d.ts.map