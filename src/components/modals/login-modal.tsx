'use client';

import { useAuthModal } from '@/store/auth-modal-store';
import { useState } from 'react';
import { Modal } from './modal';
import { FiLock, FiMail, FiUser } from 'react-icons/fi';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authClient } from '@/lib/auth-client';
import toast from 'react-hot-toast';
import { InputError } from '../ui/input-error';

const loginSchema = z.object({
    email: z.email('Пожалуйста, введите правильный email адрес'),
    password: z
        .string()
        .min(8, 'Пароль должен быть более, чем 8 символов')
        .max(100, 'Пароль слишком длинный!'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginModal() {
    const { isLoginOpen, closeLogin, openRegister } = useAuthModal();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>({
        defaultValues: {
            email: '',
            password: '',
        },
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormValues) => {
        try {
            const { error } = await authClient.signIn.email({
                email: data.email,
                password: data.password,
            });

            if (error) {
                return toast.error(error.message as string);
            }

            toast.success('Успешная авторизация!');
            reset();
            closeLogin();
        } catch (error) {
            console.error('Неудачная попытка входа', error);
        }
    };

    const handleRegister = () => {
        closeLogin();
        openRegister();
    };

    return (
        <Modal isOpen={isLoginOpen} onClose={closeLogin}>
            <div className="rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
                <div className="mb-7 text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                        <FiUser size={22} />
                    </div>
                    <h2 className="text-2xl font-semibold text-text">С возвращением!</h2>
                </div>
                <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <label
                            htmlFor="login-email"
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
                                id="login-email"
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
                            htmlFor="login-password"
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
                                id="login-password"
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
                        disabled={isSubmitting}
                        className="w-full cursor-pointer rounded-lg bg-primary py-3 font-medium text-white transition hover:bg-primary-hover"
                    >
                        {isSubmitting ? 'Входим...' : 'Войти'}
                    </button>
                    <p className="mt-6 text-center text-sm text-muted">
                        Ещё нет аккаунта?{' '}
                        <button
                            type="button"
                            className="cursor-pointer font-medium text-primary hover:underline"
                            onClick={handleRegister}
                        >
                            Зарегистрироваться
                        </button>
                    </p>
                </form>
            </div>
        </Modal>
    );
}
