import Image from 'next/image';
import { Container } from '@/components/layouts/container';
import { FiClock, FiMapPin, FiStar } from 'react-icons/fi';
import { SectionHeader } from '@/components/layouts/section-header';
import Link from 'next/link';
import { GoPlus } from 'react-icons/go';

const menuItems = [
    {
        id: 1,
        slug: 'creamy-pasta',
        name: 'Паста в сливочном соусе',
        description:
            'Нежная паста с насыщенным сливочным соусом, ароматным сыром и итальянскими травами. Идеальное сочетание мягкой текстуры, насыщенного вкуса и аппетитного аромата.',
        price: 699,
        image: '/images/pasta.jpg',
    },
    {
        id: 2,
        slug: 'pizza-margherita',
        name: 'Пицца Маргарита',
        description:
            'Классическая итальянская пицца с сочными томатами, нежной моцареллой, свежим базиликом и ароматным томатным соусом на тонком хрустящем тесте.',
        price: 599,
        image: '/images/pizza.jpg',
    },
    {
        id: 3,
        slug: 'chicken-noodles',
        name: 'Лапша с курицей',
        description:
            'Ароматная лапша с нежной курицей, свежими овощами и насыщенным соусом. Сытное блюдо с гармоничным сочетанием вкусов и приятной пикантностью.',
        price: 549,
        image: '/images/noodles.jpg',
    },
    {
        id: 4,
        slug: 'classic-cakes',
        name: 'Классические пирожные',
        description:
            'Нежные и воздушные пирожные с мягким бисквитом, аппетитным кремом и насыщенным вкусом. Идеальное сладкое дополнение к чашечке кофе или чая.',
        price: 399,
        image: '/images/cakes.jpg',
    },
];

const reviews = [
    {
        id: 1,
        name: 'Александр',
        rating: 5,
        date: '2 дня назад',
        review: 'Очень вкусная еда! Всё свежее, порции большие, а обслуживание на высшем уровне. Обязательно вернусь ещё раз!',
    },
    {
        id: 2,
        name: 'Мария',
        rating: 5,
        date: '3 дня назад',
        review: 'Прекрасный ресторан с уютной атмосферой. Заказывала пасту и салат — всё было очень вкусно. Рекомендую!',
    },
    {
        id: 3,
        name: 'Дмитрий',
        rating: 4,
        date: '5 дней назад',
        review: 'Хорошее место для обеда или ужина. Блюда вкусные, продукты свежие. Немного долго ждали заказ, но всё остальное понравилось.',
    },
    {
        id: 4,
        name: 'Анна',
        rating: 5,
        date: '1 неделю назад',
        review: 'Осталась в полном восторге! Большой выбор блюд, приятный персонал и отличное качество еды. Обязательно приду снова!',
    },
    {
        id: 5,
        name: 'Максим',
        rating: 4,
        date: '1 неделю назад',
        review: 'Очень понравилась кухня и подача блюд. Всё выглядело аппетитно и было приготовлено из свежих ингредиентов. Хорошее место!',
    },
    {
        id: 6,
        name: 'Екатерина',
        rating: 5,
        date: '2 недели назад',
        review: 'Замечательное место! Вкусная еда, уютная обстановка и внимательное обслуживание. Tomato теперь одно из моих любимых мест.',
    },
];

export default function RestaurantPage() {
    return (
        <Container className="min-h-screen pb-16">
            <section className="relative">
                <div className="relative h-56 overflow-hidden sm:h-72 md:h-80 w-full">
                    <Image
                        src="/images/fresh-bowl.jpg"
                        alt="Баннер ресторана"
                        fill
                        className="object-cover"
                        loading="eager"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                    <div className="absolute inset-0 mx-auto flex max-w-7xl items-end px-6 pb-8 md:px-16 lg:px-24 xl:px-32">
                        <div className="text-white">
                            <span className="inline-flex rounded-full bg-green-500 px-3 py-1 text-xs font-medium">
                                Сейчас открыто
                            </span>
                            <h1 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">
                                Название ресторана
                            </h1>
                            <p className="mt-2 text-sm text-white/80">Москва</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="border-b border-border bg-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between md:px-16 lg:px-24 xl:px-32">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
                        <div className="flex items-center gap-2">
                            <FiStar size={16} className="fill-current text-orange-500" />
                            <span className="font-medium text-text">4.9</span>
                            <span>(120+ отзывов)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FiClock size={16} />
                            <span>15-20 минут</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FiMapPin size={16} />
                            <span>Старый Арбат</span>
                        </div>
                        <span>
                            Стоимость доставки{' '}
                            <strong className="font-medium text-text">200 ₽</strong>
                        </span>
                    </div>
                    <p className="max-w-xl text-sm leading-relaxed text-muted">
                        Добро пожаловать в ресторан Tomato! 🍅 Мы предлагаем вкусные блюда из свежих
                        и качественных ингредиентов. В нашем меню вы найдёте ароматную пасту, свежие
                        салаты и аппетитные горячие блюда. Приходите к нам, чтобы насладиться
                        вкусной едой и уютной атмосферой!
                    </p>
                </div>
            </section>
            <section className="mx-auto max-w-7xl pt-10 md:px-16 lg:px-24">
                <SectionHeader title={'Посмотрите наше меню'} subtitle={'Меню свежих боулов'} />
                <div className="mt-8">
                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {menuItems.map((dish) => (
                            <Link
                                key={dish.id}
                                href={`/menu/${dish.slug.toLocaleLowerCase().replaceAll(' ', '-')}`}
                                className="group overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="relative aspect-4/3 overflow-hidden">
                                    <Image
                                        src={dish.image}
                                        alt={dish.name}
                                        className="object-cover transition duration-300 group-hover:scale-105"
                                        fill
                                    />
                                </div>
                                <div className="p-4">
                                    <h3 className="text-base font-semibold text-text transition group-hover:text-primary">
                                        {dish.name}
                                    </h3>
                                    <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-muted">
                                        {dish.description}
                                    </p>
                                    <div className="mt-4 flex items-center justify-between">
                                        <span className="text-lg font-bold text-primary">
                                            {dish.price.toFixed(2)} ₽
                                        </span>
                                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-lg text-white transition group-hover:bg-primary-hover">
                                            <GoPlus size={18} />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            <section className="mx-auto mt-12 max-w-7xl pt-10 md:px-16 lg:px-24 xl:px-32">
                <div className="rounded-xl border border-border bg-white sm:p-8">
                    <div className="max-w-xl">
                        <p className="text-sm font-medium text-primary">
                            Поделитесь своими впечатлениями
                        </p>
                        <h2 className="mt-1 text-2xl leading-relaxed text-muted">
                            Оставьте оценку
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                            Поделитесь впечатлениями о ресторане Tomato и расскажите другим гостям,
                            что вы о нём думаете!
                        </p>
                        <div className="mt-6 ">
                            <p className="text-sm font-medium text-text">Ваша оценка</p>
                            <div className="mt-3 flex items-center gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        type="button"
                                        key={star}
                                        className="text-gray-300 transition hover:scale-110 hover:text-orange-500"
                                    >
                                        <FiStar size={28} />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="mt-6">
                            <label htmlFor="review" className="text-sm font-medium text-text">
                                Ваш отзыв
                            </label>
                            <textarea
                                id="review"
                                rows={4}
                                placeholder="Поделитесь своими впечатлениями о посещении ресторана"
                                className="mt-2 w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                            />
                        </div>
                        <button
                            type="button"
                            className="mt-4 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                        >
                            Отправить отзыв
                        </button>
                    </div>
                </div>
            </section>
            <section className="mx-auto mt-8 max-w-7xl pb-10 md:px-16 lg:px-24 xl:px-32">
                <div className="rounded-xl border border-border bg-white sm:p-8">
                    <SectionHeader
                        title={'Отзывы наших посетителей'}
                        subtitle={'Отзывы наших гостей'}
                        description="Узнайте, что другие посетители думают о своём опыте посещения ресторана Tomato"
                    />
                    <div className="mt-8 divide-y divide-border">
                        {reviews.map((review) => (
                            <div key={review.id} className="py-6 first:pt-0 last:pb-0">
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                        <h4 className="font-semibold text-text">{review.name}</h4>
                                        <div className="mt-1 flex items-center gap-1">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <FiStar
                                                    key={star}
                                                    size={15}
                                                    className={
                                                        star <= review.rating
                                                            ? 'fill-current text-orange-500'
                                                            : 'text-gray-300'
                                                    }
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <span className="text-sm text-mited">{review.date}</span>
                                </div>
                                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                                    {review.review}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </Container>
    );
}
