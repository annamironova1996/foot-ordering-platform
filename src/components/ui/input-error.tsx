import { FiAlertCircle } from 'react-icons/fi';

export function InputError({ children }: { children: React.ReactNode }) {
    return (
        <p className="mt-1.5 flex items-center gap-1 text-xs text-error">
            <FiAlertCircle size={13} />
            {children}
        </p>
    );
}
