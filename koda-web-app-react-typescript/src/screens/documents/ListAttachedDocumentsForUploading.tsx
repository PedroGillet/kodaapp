import DocumentItemForUploading from "./DocumentItemForUploading";

export default function ListAttachedDocumentsForUploading() {

  const documents: any[] = [
    null, null, null, null
  ];

  return <div className="list-of-attached-documents-for-uploading">
    {
      documents.map((doc: any, docKey: number) => {
        return <DocumentItemForUploading key={`doc-key-${docKey}`} />
      })
    }
  </div>
}