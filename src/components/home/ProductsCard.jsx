import '../../styles/productsCard.css'
import coracaoFavoritos from '../../assets/img/coracaoFavoritos.svg'
import coracaoFavoritosVerde from '../../assets/img/coracaoFavoritoVerde.svg'
import { useState } from 'react';
import { Link } from 'react-router-dom';

function ProductsCard({ image, title, reference, slug }) {

    const [favorito, setFavorito] = useState(false);

    return (
        <article className="product-card">

            <button
                type="button"
                className="favorite-btn"
                onClick={() => setFavorito(!favorito)}
                aria-label={favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}
            >
                <img
                    src={favorito ? coracaoFavoritosVerde : coracaoFavoritos}
                    alt=""
                />
            </button>

            <div className="product-image">
                <img src={image} alt={title} />
            </div>

            <div className="product-content">

                <h3>{title}</h3>

                <span>{reference}</span>

                <Link to={slug ? `/produto/${slug}` : "/produto"} className="btn-veja-mais">
                    Veja Mais
                </Link>

            </div>

        </article>
    );
}

export default ProductsCard;