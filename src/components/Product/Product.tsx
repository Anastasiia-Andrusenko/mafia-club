// components/ProductModal.tsx
import React from "react";
import css from "./Product.module.css";
import { LuShoppingCart } from "react-icons/lu";
import { useTranslation } from "../../hooks/useTranslation";
import { TfiClose } from "react-icons/tfi";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSwipeable, SwipeEventData } from "react-swipeable";
import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import OverlayModal from "@/components/common/OverlayModal";
import ProductGallery from "./ProductGallery";

interface ProductModalProps {
  product: Product;
  productList: Product[];
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  isBasket: boolean;
  onChangeProduct: (product: Product) => void;
}

// A swipe has to be this long (px) and mostly horizontal to change the product,
// so scrolling the description with a slanted thumb never does.
const SWIPE_MIN_X = 80;
const SWIPE_AXIS_RATIO = 2;

const getProductImages = (product: Product): string[] => {
  return [
    product.imageUrl1,
    product.imageUrl2,
    product.imageUrl3,
    product.imageUrl4,
    product.imageUrl5,
    product.imageUrl6,
    product.imageUrl7,
    product.imageUrl8,
    product.imageUrl9,
    product.imageUrl10,
  ].filter((img): img is string => typeof img === "string");
};

const ProductModal: React.FC<ProductModalProps> = ({
  product,
  productList,
  onClose,
  onChangeProduct,
  isBasket = false,
}) => {
  const { t } = useTranslation();
  const { addToCart } = useCart();
  const notify = () => toast.success(`${product.name} ${t.basket.add}`);
  const images = getProductImages(product);

  const index = productList.findIndex((p) => p.id === product.id);
  const hasSiblings = productList.length > 1;

  const showSibling = (step: 1 | -1) => {
    const next = (index + step + productList.length) % productList.length;
    onChangeProduct(productList[next]);
  };

  const handleSwiped = ({ dir, absX, absY, event }: SwipeEventData) => {
    if (!hasSiblings || (dir !== "Left" && dir !== "Right")) return;
    if (absX < SWIPE_MIN_X || absX < absY * SWIPE_AXIS_RATIO) return;
    if ((event.target as Element).closest("[data-no-swipe]")) return;
    // Panning a pinch-zoomed page or adjusting a text selection is not a swipe.
    if ((window.visualViewport?.scale ?? 1) > 1.01) return;
    if (window.getSelection()?.isCollapsed === false) return;
    showSibling(dir === "Left" ? 1 : -1);
  };

  // Touch only (no trackMouse): a mouse drag belongs to text selection.
  const swipeHandlers = useSwipeable({
    onSwiped: handleSwiped,
    swipeDuration: 600,
  });

  const paragraphs = [
    product.mainDesk,
    product.description1,
    product.description2,
    product.description3,
    product.other,
  ].filter(Boolean);

  const cardTypes = [
    product.cartType1,
    product.cartType2,
    product.cartType3,
    product.cartType4,
    product.cartType5,
    product.cartType6,
    product.cartType7,
  ].filter(Boolean);

  return (
    <OverlayModal
      isOpen
      onClose={onClose}
      overlayClassName={css.backdrop}
      wrapperClassName={css.dialog}
      trapFocus
      label={product.name}
    >
      {/* Takes the initial focus: inside the dialog for the keyboard, without
          drawing a ring around a button for those who opened it by mouse. */}
      <div
        className={css.modalContent}
        tabIndex={-1}
        data-autofocus
        {...swipeHandlers}
      >
        <button
          type="button"
          onClick={onClose}
          className={css.btnClose}
          aria-label={t.a11y.closePhoto}
        >
          <TfiClose aria-hidden="true" />
        </button>
        {/* Keyed: a new product starts scrolled to the top, on its 1st photo. */}
        <motion.div
          key={product.id}
          className={css.scrollArea}
          tabIndex={0}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <h2 className={css.name}>{product.name}</h2>
          <ProductGallery
            images={images.length ? images : ["/img/logo.png"]}
            alt={product.name}
          />

          {paragraphs.map((text, i) => (
            <p key={i} className={css.product_desk}>
              {text}
            </p>
          ))}
          {cardTypes.length > 0 && (
            <ul>
              {cardTypes.map((cardType, i) => (
                <li key={i}>{cardType}</li>
              ))}
            </ul>
          )}
          {!isBasket && (
            <div className={css.btn_list}>
              <p className={css.product_price}>{product.price} грн</p>
              <button
                type="button"
                className={css.btn}
                onClick={() => {
                  addToCart(product);
                  notify();
                  onClose();
                }}
              >
                <LuShoppingCart aria-hidden="true" />
                {t.shopP.btnBuy}
              </button>
            </div>
          )}
        </motion.div>
        {hasSiblings && (
          <div className={css.productNav}>
            <button
              type="button"
              className={css.navBtn}
              onClick={() => showSibling(-1)}
            >
              <FaChevronLeft aria-hidden="true" />
              {t.shopP.prevProduct}
            </button>
            <button
              type="button"
              className={css.navBtn}
              onClick={() => showSibling(1)}
            >
              {t.shopP.nextProduct}
              <FaChevronRight aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </OverlayModal>
  );
};

export default ProductModal;
