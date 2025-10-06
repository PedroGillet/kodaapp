import { Button } from "react-bootstrap";
import AuthWrap from "../Auth/AuthWrap";
import LoginHeadNavigation from "../Auth/LoginHeadNavigation";

import illustration_files from './../../assets/Images/illustration-files.png';
import ListAttachedDocumentsForUploading from "./ListAttachedDocumentsForUploading";


export default function ScreenUploadYourFirstDocuments() {
  return <AuthWrap type="uplod-your-first-document-screen" headingElements={
    <LoginHeadNavigation rightButtons={
      <>
        <Button variant="light" className="btn-login-social">Skip</Button>
        <Button variant="dark">Continue</Button>
      </>
    } />
  }>
    <div className="auth-heading">
      <h1>Upload first Document</h1>
      <p>Fill in the form to create your Koda account.</p>
    </div>

    <div className="files-drag-and-drop">
      <div className="files-drag-and-drop-container">
        <div className="content">
          <img src={illustration_files} alt="Upload Documents" className="logo" />
          <div className="content-heading">
            <h2>Upload Documents or drag-n-drop</h2>
            <p>
              Upload your first document
              <br />
              All file types supported (max 15MB)
            </p>
          </div>
          <div className="buttons">
            <Button variant="light">Select Files</Button>
          </div>
        </div>
      </div>

      <ListAttachedDocumentsForUploading />

    </div>

  </AuthWrap>
}