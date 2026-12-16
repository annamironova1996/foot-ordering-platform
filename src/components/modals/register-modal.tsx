'use client';

import { useAuthModal } from '@/store/auth-modal-store';

import { Modal } from './modal';
import { FiLock, FiMail, FiUser } from 'react-icons/fi';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { InputError } from '../ui/input-error';
import { authClient } from '@/lib/auth-client';
import toast from 'react-hot-toast';

const registerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, 'Имя должно быть более, чем 2 символа')
        .max(50, 'Имя должно быть не более 50 символов'),
    email: z.email('Пожалуйста, введите правильный email адрес'),
    password: z
        .string()
        .min(8, 'Пароль должен быть более, чем 8 символов')
        .max(100, 'Пароль слишком длинный!'),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterModal() {
    const { isRegisterOpen, closeRegister, openLogin } = useAuthModal();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFormValues>({
        defaultValues: {
            name: '',
            email: '',
            password: '',
        },
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterFormValues) => {
        try {
            const { error } = await authClient.signUp.email({
                name: data.name,
                email: data.email,
                password: data.password,
            });

            if (error) {
                return toast.error(error.message as string);
            }

            toast.success('Регистрация прошла успешно!');
            reset();
            closeRegister();
        } catch (error) {
            console.error('Неудачная попытка регистрации', error);
        }
    };

    const handleLogin = () => {
        closeRegister();
        openLogin();
    };

    return (
        <Modal isOpen={isRegisterOpen} onClose={closeRegister}>
            <div className="rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
                <div className="mb-7 text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                        <FiUser size={22} />
                    </div>
                    <h2 className="text-2xl font-semibold text-text">Создать аккаунт</h2>
                    <p className="mt-2 text-sm text-muted">
                        Присоединяйтесь к нам и начните заказывать уже сегодня!
                    </p>
                </div>
                <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <label
                            htmlFor="register-name"
                            className="mb-2 block text-sm font-medium text-text"
                        >
                            Полное имя
                        </label>
                        <div className="relative">
                            <FiUser
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                            />
                            <input
                                id="register-name"
                                type="text"
                                {...register('name')}
                                placeholder="Введите Ваше полное имя"
                                required
                                className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                            />
                        </div>
                        {errors.name && <InputError>{errors.name.message}</InputError>}
                    </div>
                    <div>
                        <label
                            htmlFor="register-email"
                            className="mb-2 block text-sm font-medium text-text"
                        >
                            Электронная почта
                        </label>
                        <div className="relative">
                            <FiMail
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                            />
                            <input
                                id="register-email"
                                type="email"
                                {...register('email')}
                                placeholder="Введите адрес электронной почты"
                                required
                                className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                            />
                        </div>
                        {errors.email && <InputError>{errors.email.message}</InputError>}
                    </div>
                    <div>
                        <label
                            htmlFor="register-password"
                            className="mb-2 block text-sm font-medium text-text"
                        >
                            Пароль
                        </label>
                        <div className="relative">
                            <FiLock
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                            />
                            <input
                                id="register-password"
                                type="password"
                                {...register('password')}
                                placeholder="Введите пароль"
                                required
                                className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                            />
                        </div>
                        {errors.password && <InputError>{errors.password.message}</InputError>}
                    </div>
                    <button
                        type="submit"
                        className="w-full cursor-pointer rounded-lg bg-primary py-3 font-medium text-white transition hover:bg-primary-hover"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Создаем аккаунт...' : 'Создать аккаунт'}
                    </button>
                    <p className="mt-6 text-center text-sm text-muted">
                        Уже есть аккаунт?{' '}
                        <button
                            type="button"
                            className="cursor-pointer font-medium text-primary hover:underline"
                            onClick={handleLogin}
                        >
                            Войти
                        </button>
                    </p>
                </form>
            </div>
        </Modal>
    );
}
