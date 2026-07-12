export interface Customer {
    customerCode: string;
    customerName: string;
    customerInn?: string;
    customerKpp?: string;
    customerLegalAddress?: string;
    customerPostalAddress?: string;
    customerEmail?: string;
    customerCodeMain?: string;
    isOrganization: boolean;
    isPerson: boolean;
}

export interface Lot {
    id?: number;
    lotName: string;
    customerCode: string;
    price: number;
    currencyCode: 'RUB' | 'USD' | 'EUR';
    ndsRate: 'Без НДС' | '18%' | '20%';
    placeDelivery?: string;
    dateDelivery?: string;
}