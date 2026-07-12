package com.example.demo.dto;

import java.math.BigDecimal;

public class LotDTO {
    private Integer id;
    private String lotName;
    private String customerCode;
    private BigDecimal price; // изменено на BigDecimal
    private String currencyCode;
    private String ndsRate;
    private String placeDelivery;
    private String dateDelivery;

    // геттеры и сеттеры
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getLotName() { return lotName; }
    public void setLotName(String lotName) { this.lotName = lotName; }

    public String getCustomerCode() { return customerCode; }
    public void setCustomerCode(String customerCode) { this.customerCode = customerCode; }

    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public String getCurrencyCode() { return currencyCode; }
    public void setCurrencyCode(String currencyCode) { this.currencyCode = currencyCode; }

    public String getNdsRate() { return ndsRate; }
    public void setNdsRate(String ndsRate) { this.ndsRate = ndsRate; }

    public String getPlaceDelivery() { return placeDelivery; }
    public void setPlaceDelivery(String placeDelivery) { this.placeDelivery = placeDelivery; }

    public String getDateDelivery() { return dateDelivery; }
    public void setDateDelivery(String dateDelivery) { this.dateDelivery = dateDelivery; }
}