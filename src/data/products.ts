export interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    image: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "Reloj Minimalista Aura",
        price: 129,
        description: "Diseño ultra-delgado con acabados en titanio.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"
    },
    {
        id: 2,
        name: "Earpods Vibe Pro",
        price: 199,
        description: "Cancelación de ruido activa y sonido espacial.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
    },
    {
        id: 3,
        name: "Cámara Instantánea Neo",
        price: 89,
        description: "Captura momentos con un toque analógico moderno.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80"
    },
    {
        id: 4,
        name: "Mochila Nomad Tech",
        price: 145,
        description: "Resistente al agua con compartimento para laptop de 16\".",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"
    },
    {
        id: 5,
        name: "Lámpara de Mesa Eclipse",
        price: 75,
        description: "Iluminación ambiental regulable por toque.",
        image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=800&q=80"
    },
    {
        id: 6,
        name: "Teclado Mecánico Aura G",
        price: 160,
        description: "Switches táctiles silenciosos y retroiluminación RGB sutil.",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80"
    },
    {
        id: 7,
        name: "Botella Térmica Hydro",
        price: 35,
        description: "Mantiene la temperatura por 24 horas. Acero inoxidable.",
        image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800&q=80"
    },
    {
        id: 8,
        name: "Gafas de Sol Horizon",
        price: 110,
        description: "Lentes polarizados con protección UV400 completa.",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80"
    }
];
