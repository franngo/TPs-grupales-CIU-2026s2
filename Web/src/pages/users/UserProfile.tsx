import { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import type { Usuario, SimpleUser, SimpleProduct, PaginatedResponse } from "../../types/types.ts";
import { getUser, getUserById, getUserProducts } from '../../services/api/user.service.ts';
import { removeToken } from '../../services/storage.ts';
import {
    ProductGrid,
    Pagination,
    BlueButton,
    NoResults
} from '../../components/';
import "./UserProfile.css"

interface UserProfileProps {
    user: Usuario | null;
    setUser: (user: Usuario | null) => void;
}

const UserProfile = ({user, setUser} : UserProfileProps) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const currentPage = Number(searchParams.get("page")) || 1;
    const currentPageOwnerProducts = Number(searchParams.get("page")) || 1;
    //const currentPageOwnerLikedProducts = 1;

    // Si llegamos a este componente y no hay path parameter id es porque accedimos a la vista del perfil propio y no a la de perfil ajeno.
    // También contemplamos el caso borde de si se accedió mediante la otra url pero al perfil del propio usuario loggeado.
    const esPerfilPropio = !id || id===user?.id;

    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const [profile, setProfile] = useState<Usuario | SimpleUser | null>(null);
    const [activeTab, setActiveTab] = useState<'liked' | 'sales' | 'purchases' | 'myProducts'>('liked');

    const [userProductsData, setUserProductsData] = useState<PaginatedResponse<SimpleProduct> | null>(null); //los productos del usuario NO DUEÑO (si el usuario en cuestión es no dueño. Sino, esto es vacío)
    
    const [ownerProductsData, setOwnerProductsData] = useState<PaginatedResponse<SimpleProduct> | null>(null);
    //const [ownerLikedProductsData, setOwnerLikedProductsData] = useState<PaginatedResponse<SimpleProduct> | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setIsLoading(true);

                if (esPerfilPropio) {
                    setProfile(user);

                    try {
                        const productsResponse = await getUserProducts(user.id, currentPageOwnerProducts);
                        setOwnerProductsData(productsResponse);
                        //setOwnerLikedProductsData(null);
                    } catch(error) {
                        setError(error.message);
                    }
                } else {
                
                const [userResponse, productsResponse] = await Promise.all([
                    getUserById(id!),
                    getUserProducts(id!, currentPage)
                ]);
                setProfile(userResponse);
                setUserProductsData(productsResponse);
                }               
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        }

        fetchUser();
    }, [id, esPerfilPropio, currentPage]); 
    // id y esPerfilPropio las tenemos en el array de dependencias para cubrir el caso de que estoy en un perfil de usuario y le doy a "mi perfil" en el navbar, lo cual hace que id y, por ende, esPerfilPropio cambien, por lo que deberíamos volver a ejecutar el efecto.

    // Estos son los handlers de paginación para el perfil ajeno (no para el propio porque en ese no usamos paginación) (Pensar si está bien eso)
    const handlePrevPage = (paginaAct) => {
        if (paginaAct > 1) {
        setSearchParams({ page: (paginaAct - 1).toString() });
        }
    };

    const handleNextPage = (productosUsuario, paginaAct) => {
        if (productosUsuario && paginaAct < productosUsuario.amountOfPages) {
        setSearchParams({ page: (paginaAct + 1).toString() });
        }
    };

    if (isLoading) return <p>Cargando usuarios...</p>;

    if (error) {
        return (
            <NoResults
                title="El usuario no existe"
                message={"Verificá que el nombre sea correcto."}
            />
        );
    }

    const isCompleteUser = (p: Usuario | SimpleUser): p is Usuario => {
        return 'likedProducts' in p;
    };

    return (
        <div className="user-profile-container">

        <div className="profile-header">
            <div className="profile-info-wrapper">
            <div className="profile-avatar">
                {profile.image ? (
                <img src={profile.image} alt={profile.name} className="profile-avatar-img" />
                ) : (
                profile.name.charAt(0).toUpperCase()
                )}
            </div>
            <div>
                <h1 className="profile-name">{profile.name}</h1>
                <p className="profile-email">{profile.email}</p>
            </div>
            </div>

            {esPerfilPropio && isCompleteUser(profile) && (
            <div className="profile-actions">
                <BlueButton
                    variant="secondary"
                    size="medium"
                    onClick={() => navigate("/newProduct")}
                >
                    + Agregar producto
                </BlueButton>

                <BlueButton
                    variant="primary"
                    size="medium"
                    onClick={() => {
                        removeToken();
                        setUser(null);
                    }}
                >
                    Logout
                </BlueButton>
            </div>
            )}
        </div>


        {esPerfilPropio && isCompleteUser(profile) ? (
            <div>
            <div className="profile-tabs">
                <button
                onClick={() => setActiveTab('liked')}
                className={`tab-button ${activeTab === 'liked' ? 'active' : ''}`}
                >
                Likeados
                </button>
                <button
                onClick={() => setActiveTab('sales')}
                className={`tab-button ${activeTab === 'sales' ? 'active' : ''}`}
                >
                Ventas
                </button>
                <button
                onClick={() => setActiveTab('purchases')}
                className={`tab-button ${activeTab === 'purchases' ? 'active' : ''}`}
                >
                Compras
                </button>
                <button
                onClick={() => setActiveTab('myProducts')}
                className={`tab-button ${activeTab === 'myProducts' ? 'active' : ''}`}
                >
                Mis productos
                </button>
            </div>

            <div className="tab-content">
                {activeTab === 'liked' && (
                    <ProductGrid products={profile.likedProducts || []} user={user} />
                )}

                {activeTab === 'myProducts' && (
                /* <ProductGrid products={profile.products || []} user={user} /> */

                    <div>
                    <h2 className="section-title">Publicaciones del usuario</h2>
                    {ownerProductsData && ownerProductsData.items.length > 0 ? (
                        <>
                        <ProductGrid products={ownerProductsData.items} user={user} />
                        <Pagination
                            currentPage={currentPageOwnerProducts}
                            totalPages={ownerProductsData.amountOfPages}
                            onPrevPage={() => handlePrevPage(currentPageOwnerProducts)}
                            onNextPage={() => handleNextPage(ownerProductsData, currentPageOwnerProducts)}
                        />
                        </>
                    ) : (
                        <p className="empty-message">Este usuario no tiene productos publicados.</p>
                    )}
                    </div>
                )}

                {activeTab === 'sales' && (
                <div>
                    <h2 className="section-title">Historial de Ventas</h2>
                    {profile.salesHistory && profile.salesHistory.length > 0 ? (
                    <div className="history-list">
                        {profile.salesHistory.map((sale, index) => (
                        <div key={index} className="history-item">
                            <div className="history-item-details">
                            <p className="history-item-title">{sale.product.title}</p>
                            <p className="history-item-subtitle">Cantidad: {sale.amount} | Fecha: {new Date(sale.date).toLocaleDateString()}</p>
                            <p className="history-item-subtitle">Comprador: {sale.user.name}</p>
                            </div>
                            <span className="history-item-price">${sale.product.price}</span>
                        </div>
                        ))}
                    </div>
                    ) : (
                    <p className="empty-message">No tienes ventas registradas.</p>
                    )}
                </div>
                )}

                {activeTab === 'purchases' && (
                <div>
                    <h2 className="section-title">Historial de Compras</h2>
                    {profile.purchaseHistory && profile.purchaseHistory.length > 0 ? (
                    <div>
                        {profile.purchaseHistory.map((purchase, index) => (
                        <div key={index} className="purchase-card">
                            <p className="purchase-date">Fecha: {new Date(purchase.date).toLocaleDateString()}</p>
                            {purchase.items.map((item, i) => (
                            <div key={i} className="purchase-subitem">
                                <span>{item.product.title} (x{item.amount})</span>
                                <span className="history-item-price">${item.product.price * item.amount}</span>
                            </div>
                            ))}
                        </div>
                        ))}
                    </div>
                    ) : (
                    <p className="empty-message">No tienes compras registradas.</p>
                    )}
                </div>
                )}
            </div>
        </div>
        ) : (
            <div>
            <h2 className="section-title">Publicaciones del usuario</h2>
            {userProductsData && userProductsData.items.length > 0 ? (
                <>
                <ProductGrid products={userProductsData.items} user={user} />
                <Pagination
                    currentPage={currentPage}
                    totalPages={userProductsData.amountOfPages}
                    onPrevPage={() => handlePrevPage(currentPage)}
                    onNextPage={() => handleNextPage(userProductsData, currentPage)}
                />
                </>
            ) : (
                <p className="empty-message">Este usuario no tiene productos publicados.</p>
            )}
            </div>
        )}
        </div>
    );
};

export default UserProfile;
