export const bootstrap = (): void => {
  enum OrderStatus {
    PENDING, // default zero
    DELIVERED = 'Entregue',
    CANCELLED = 'Cancelado',
  }
  console.log(OrderStatus);
  //console.log(OrderStatus.DELIVERED);
  //console.log(OrderStatus[1]);

  enum OrderStatus {
    WAITINFFORPAYMENT = 554,
    SENT = 'Enviado',
  }

  function changeOrderStatus(newStatus: OrderStatus) {
    if (newStatus === OrderStatus.SENT) {
      // ... pra enviar um email ao cliente
      console.log('Novo status:', newStatus);
    }
  }
  changeOrderStatus(OrderStatus.SENT);
};
