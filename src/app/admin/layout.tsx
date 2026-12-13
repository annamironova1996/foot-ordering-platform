import { AdminLayout } from '@/components/layouts/admin-layout';

export default function Admin({ children }: Readonly<{ children: React.ReactNode }>) {
    return <AdminLayout>{children}</AdminLayout>;
}
