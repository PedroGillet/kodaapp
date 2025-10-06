/**
 *
 * @param question
 * @returns
 * Will return result that contain items reffered to the question
 * You can attach 10 files max
 */
export declare const AI_InitQuestion: (question: {
    chatScreenType: "not-defined-yet" | "document-id-based" | "global-chat";
    parentDocumentId?: string;
    DocumentsIDs?: any[];
    question: string;
    userId: string;
}, AbortTheQuestion: () => boolean) => Promise<{
    success: boolean;
    parsedAIResult: any;
    error?: never;
} | {
    success: boolean;
    error: unknown;
    parsedAIResult?: never;
} | null>;
export declare const ConvertAIResultInCOntentForBack: (result: {
    SummarizeDocument: boolean;
    SummarizeDocumentText: string;
    AskItemsList: boolean;
    AskItemsList_LeadParagraph: string;
    AskItemList_CompleteContent: string;
    PromptNotDefined: string;
}) => string;
//# sourceMappingURL=initQuestion.d.ts.map