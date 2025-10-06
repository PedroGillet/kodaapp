import DashboardSidebar from "./DashboardSidebar";

export default function ScreenDashboard() {
  return <div className="dashboard">
    <DashboardSidebar />
    {
      /*<div style={{
      width: '300px',
      backgroundColor: '#cccccc'
    }}>AAA</div>*/
    }
    <main>

      {/*the screen will have this look down:*/}
      <div className="additional-sidebar">
        This will be the additional sidebar, sometimes will be sidebar, sometimes not
      </div>
      <div className="content-wrap">
        <div className="main-header">This will be the header, sometimes will be header, sometimes not</div>
        <div className="main-content">This will be the content</div>
        <div className="main-footer">This will be the footer, sometimes will be footer, sometimes not</div>
      </div>
      {/*the screen will have this look up:*/}


    </main>
  </div>
}