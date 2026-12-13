import { DishCard } from '@/components/common/dish-card';
import { Container } from '@/components/layouts/container';
import { SectionHeader } from '@/components/layouts/section-header';

const categories = [
    {
        id: 1,
        name: 'Завтраки',
    },
    {
        id: 2,
        name: 'Десерты',
    },
    {
        id: 3,
        name: 'Мороженое',
    },
    {
        id: 4,
        name: 'Лапша',
    },
    {
        id: 5,
        name: 'Паста',
    },
    {
        id: 6,
        name: 'Пицца',
    },
    {
        id: 7,
        name: 'Роллы',
    },
    {
        id: 8,
        name: 'Овощи',
    },
];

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

export default function MenuPage() {
    return (
        <Container className="min-h-screen pb-16">
            <section className="mx-auto max-w-3xl px-6 pt-10 text-center">
                <SectionHeader
                    as="h1"
                    title={'Вкусная еда на любой вкус'}
                    subtitle={'Ознакомьтесь с нашим меню'}
                    description={
                        'Откройте для себя разнообразие вкусных блюд, десертов и напитков из ресторанов поблизости'
                    }
                />
            </section>
            <section className="mx-auto mt-8 max-w-7xl px-6 md:px-16 lg:px-24 xl:px-32">
                <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                    {categories.map((category) => (
                        <button
                            type="button"
                            key={category.id}
                            className={`cursor-pointer shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition border border-border bg-white text-muted hover:border-primary hover:text-primary`}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>
            </section>
            <section className="mx-auto mt-8 max-w-7xl px-6">
                <SectionHeader title={'Все блюда'} subtitle={`${menuItems.length} вкусных блюд`} />
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {menuItems.map((item) => (
                        <DishCard
                            key={item.id}
                            id={item.id}
                            slug={item.slug}
                            image={item.image}
                            name={item.name}
                            description={item.description}
                            price={item.price}
                        />
                    ))}
                </div>
            </section>
        </Container>
    );
}
