import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import ProductGallery from './ProductGallery';
import BlueButton from '../BlueButton';
import { styles } from '../../styles/components-styles/productDetails.style';

interface ProductInfoProps {
  product: any;
  amount: number;
  setAmount: React.Dispatch<React.SetStateAction<number>>;
  onAddToCart: () => void;
  isOwner?: boolean;
}

const ProductInfo = ({
  product,
  amount,
  setAmount,
  onAddToCart,
  isOwner = false,
}: ProductInfoProps) => {
  return (
    <View style={styles.whiteCard}>
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.seller}>Por {product.owner?.name}</Text>

      {product.images && product.images.length > 0 && (
        <ProductGallery images={product.images} />
      )}

      <Text style={styles.price}>$ {product.price?.toLocaleString('es-AR')}</Text>
      <Text style={styles.installments}>En 12 cuotas de $ {(product.price / 12).toFixed(2)}</Text>
      <Text style={styles.shipping}>
        Envío: $ {product.shipping?.price ? product.shipping.price.toLocaleString('es-AR') : 'Gratis'}
      </Text>

      {isOwner ? (
        <View style={[styles.actionContainer, { marginTop: 12 }]}>
          <Text style={{ color: '#666', fontStyle: 'italic', textAlign: 'center' }}>
            Esta es tu publicación. No podés agregarla al carrito ni comprarla.
          </Text>
        </View>
      ) : (
        <>
          <View style={styles.amountContainer}>
            <Text style={styles.amountText}>Cantidad:</Text>
            <View style={styles.amountControls}>
              <TouchableOpacity onPress={() => setAmount(a => Math.max(1, a - 1))} style={styles.qtyBtn}>
                <Text>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyValue}>{amount} unidades</Text>
              <TouchableOpacity onPress={() => setAmount(a => a + 1)} style={styles.qtyBtn}>
                <Text>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.actionContainer}>
            <BlueButton title="Agregar al carrito" onPress={onAddToCart} />
          </View>
        </>
      )}
    </View>
  );
};

export default ProductInfo;