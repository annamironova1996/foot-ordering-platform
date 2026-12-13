import { AdminSidebar } from '../admin/admin-sidebar';

export function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className="flex min-h-screen bg-background">
            <AdminSidebar />
            <div className="flex-1 overflow-y-auto bg-surface">
                <div className="mx-auto max-w-7xl p-4 mt-15 lg:mt-0 sm:p-6 lg:p-8">{children}</div>
            </div>
        </main>
    );
}
