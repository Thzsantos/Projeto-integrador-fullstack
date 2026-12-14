import { useState } from 'react';
import '../../styles/products.css'
import ProductsCard from './ProductsCard';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"

import cadeiraref11 from '../../assets/img/cadeiraref11.svg'
import cadeiraref10 from '../../assets/img/cadeiraref10.svg'
import cadeiraref09 from '../../assets/img/cadeiraref09.svg'
import cadeiraref08 from '../../assets/img/cadeiraref08.svg'
import longarinasref07 from '../../assets/img/longarinasref07.svg'
import armariosref05 from '../../assets/img/armariosref05.svg'
import sofasref06 from '../../assets/img/sofasref06.svg'
import mesasref04 from '../../assets/img/mesasref04.svg'
import mascasref03 from '../../assets/img/macasref03.svg'





function Products() {
    const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');

    const categorias = [
        { label: 'Todos' },
        { label: 'Cadeiras' },
        { label: 'Sofás e Longarinas' },
        { label: 'Mesas e Armários' },
        { label: 'Clínica' },
    ];

    const products = [
        {
            image: cadeiraref11,
            title: "Vision Gamer",
            reference: "REF. 11",
            slug: "vision-gamer",
            categoria: "Cadeiras"
        },
        {
            image: cadeiraref10,
            title: "Presidente Brizza",
            reference: "REF. 10",
            slug: "presidente-brizza",
            categoria: "Cadeiras"
        },
        {
            image: cadeiraref09,
            title: "Diretor Pollux",
            reference: "REF. 09",
            slug: "diretor-pollux",
            categoria: "Cadeiras"
        },
        {
            image: cadeiraref08,
            title: "Secretária Sky - Addit",
            reference: "REF. 08",
            slug: "secretaria-sky-addit",
            categoria: "Cadeiras"
        },
        {
            image: longarinasref07,
            title: "Longarinas - Modelos",
            reference: "REF. 07",
            slug: "cadeiras-fixas",
            categoria: "Sofás e Longarinas"
        },
        {
            image: sofasref06,
            title: "Sofás Recepção",
            reference: "REF. 06",
            slug: "sofas-e-poltronas",
            categoria: "Sofás e Longarinas"
        },
        {
            image: armariosref05,
            title: "Armários - Modelos",
            reference: "REF. 05",
            slug: "armarios",
            categoria: "Mesas e Armários"
        },
        {
            image: mesasref04,
            title: "Estação de trabalho",
            reference: "REF. 04",
            slug: "mesas-e-estacoes",
            categoria: "Mesas e Armários"
        },
        {
            image: mascasref03,
            title: "Macas e mochos",
            reference: "REF. 03",
            slug: "macas-e-mochos",
            categoria: "Clínica"
        }
    ];

    const produtosFiltrados = categoriaAtiva === 'Todos'
        ? products
        : products.filter((item) => item.categoria === categoriaAtiva);

    return (
        <section id="produtos" className="section-products">

            <h2>Nossos Produtos</h2>

            <div className="products-tabs" role="tablist" aria-label="Categorias de produtos">
                {categorias.map((cat) => (
                    <button
                        key={cat.label}
                        type="button"
                        role="tab"
                        aria-selected={categoriaAtiva === cat.label}
                        className={`products-tab ${categoriaAtiva === cat.label ? 'active' : ''}`}
                        onClick={() => setCategoriaAtiva(cat.label)}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

<div className="products-carousel">
            <Swiper
                key={categoriaAtiva}
                slidesPerView={1}
                spaceBetween={16}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                    1280: { slidesPerView: 4 },
                }}
                grabCursor={true}>

                {produtosFiltrados.map((product) => (

                    <SwiperSlide key={product.slug}>
                        <ProductsCard
                            image={product.image}
                            title={product.title}
                            reference={product.reference}
                            slug={product.slug}
                        />
                    </SwiperSlide>

                ))}

            </Swiper>
</div>
        </section>
    );
}

export default Products;