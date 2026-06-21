import { useRef, useState } from "react";
import Modal from "react-native-modal";

const ModalComponent = ({
  isModalVisible,
  setModalVisible,
  setMoney,
  children,
}) => {
  const scrollViewRef = useRef(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  return (
    <Modal
      isVisible={isModalVisible}
      scrollOffset={scrollOffset}
      scrollOffsetMax={500}
      scrollTo={(p) => scrollViewRef.current?.scrollTo(p)}
      propagateSwipe
      style={{ justifyContent: "flex-end", margin: 0 }}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      swipeDirection={["down"]}
      onSwipeComplete={() => {
        (setModalVisible(false), setMoney(0));
      }}
      onBackdropPress={() => {
        (setModalVisible(false), setMoney(0));
      }}
      onBackButtonPress={() => {
        (setModalVisible(false), setMoney(0));
      }}
      useNativeDriverForBackdrop
    >
      {children}
    </Modal>
  );
};

export default ModalComponent;
