import { Button } from 'react-bootstrap';
import example_document_type_logo from './../../assets/Images/demo-file-type.png';

export default function DocumentItemForUploading() {

  return <div className="document-for-uploading">
    <div className="z-progress" >
      <div className="inside" style={{
        width: `${Math.round(Math.random() * 100)}%`
      }} />
    </div>
    <div className="content-wrap">
      <img src={example_document_type_logo} alt="Document Type" />
      <div className="content">
        <p className="file-name">Doc1.pdf</p>
        <p className="uploading-status">200 KB – 60% uploaded</p>
      </div>
    </div>
    <Button variant="light" className='btn-document-remove' />
  </div>
}