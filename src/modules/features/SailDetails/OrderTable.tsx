import React from 'react';
import { useTranslation } from 'react-i18next';
import OrderRow from './OrderRow';
import { HiOutlineExternalLink } from 'react-icons/hi';
import { Booking } from './types';
import './OrderTable.css';

interface OrderTableProps {
  bookings: Booking[];
}

const OrderDetailsTable: React.FC<OrderTableProps> = ({ bookings }) => {
  const { t } = useTranslation();

  return (
    <div className="orders-card">
      <div className="card-header">
        <div className="title-container">
          <HiOutlineExternalLink className="header-icon" />
          <h2 className="card-title">{t('shipmentOrders.pageTitle')}</h2>
        </div>
      </div>

      <div className="table-container">
        <table className="orders-table">
          <thead>
            <tr className="table-header">
              <th>{t('shipmentOrders.orderNumber')}</th>
              <th>{t('shipmentOrders.customerName')}</th>
              <th>{t('shipmentOrders.phone')}</th>
              <th>{t('shipmentOrders.passengersSail')}</th>
              <th>{t('shipmentOrders.passengersActivity')}</th>
              <th>{t('shipmentOrders.finalPrice')}</th>
              <th>{t('shipmentOrders.paymentType')}</th>
              <th>{t('shipmentOrders.comments')}</th>
              <th>{t('shipmentOrders.actions')}</th>
            </tr>
          </thead>
          <tbody className="table-body">
             {bookings && bookings.length > 0 ? (
              bookings.map((booking) => (
                <OrderRow
                  key={booking.booking_id}
                  order={booking} 
                />
              ))
            ) : (
              <tr>
                <td colSpan={9} className="text-center">
                  {t('shipmentOrders.noBookingsFound', 'לא נמצאו הזמנות עבור שייט זה.')}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderDetailsTable;