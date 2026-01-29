import Sidebar from '../components/Sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#FAFAFA' }}>
      <Sidebar />
      <main className="flex-1 ml-64 p-12">
        {children}
      </main>
    </div>
  );
}
