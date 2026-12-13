'use client';

import { useAuthModal } from '@/store/authModalStore';
import { useState } from 'react';
import { Modal } from './modal';
import { FiLock, FiMail, FiUser } from 'react-icons/fi';

export function RegisterModal() {
    const { isRegisterOpen, closeRegister, openLogin } = useAuthModal();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();

        console.log(name, email, password);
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
                <form className="space-y-4" onSubmit={handleSubmit}>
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
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Введите Ваше полное имя"
                                required
                                className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                            />
                        </div>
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
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Введите адрес электронной почты"
                                required
                                className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                            />
                        </div>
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
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Введите пароль"
                                required
                                className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                            />
                        </div>
                    </div>
                    <button
                        type="button"
                        className="w-full cursor-pointer rounded-lg bg-primary py-3 font-medium text-white transition hover:bg-primary-hover"
                    >
                        Создать аккаунт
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
