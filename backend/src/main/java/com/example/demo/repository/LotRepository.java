package com.example.demo.repository;

import com.example.demo.dto.LotDTO;
import org.jooq.DSLContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

import static jooqdata.tables.Lot.LOT;

@Repository
public class LotRepository {

    @Autowired
    private DSLContext dsl;

    public List<LotDTO> findAll() {
        return dsl.selectFrom(LOT)
                .fetch()
                .map(record -> {
                    LotDTO dto = new LotDTO();
                    dto.setId(record.getId());
                    dto.setLotName(record.getLotName());
                    dto.setCustomerCode(record.getCustomerCode());
                    dto.setPrice(record.getPrice());          // BigDecimal
                    dto.setCurrencyCode(record.getCurrencyCode());
                    dto.setNdsRate(record.getNdsRate());
                    dto.setPlaceDelivery(record.getPlaceDelivery());
                    dto.setDateDelivery(record.getDateDelivery() != null ? record.getDateDelivery().toString() : null);
                    return dto;
                });
    }

    public LotDTO findById(Integer id) {
        var record = dsl.selectFrom(LOT)
                .where(LOT.ID.eq(id))
                .fetchOne();
        if (record == null) return null;
        LotDTO dto = new LotDTO();
        dto.setId(record.getId());
        dto.setLotName(record.getLotName());
        dto.setCustomerCode(record.getCustomerCode());
        dto.setPrice(record.getPrice());
        dto.setCurrencyCode(record.getCurrencyCode());
        dto.setNdsRate(record.getNdsRate());
        dto.setPlaceDelivery(record.getPlaceDelivery());
        dto.setDateDelivery(record.getDateDelivery() != null ? record.getDateDelivery().toString() : null);
        return dto;
    }

    public void insert(LotDTO dto) {
        dsl.insertInto(LOT)
                .set(LOT.LOT_NAME, dto.getLotName())
                .set(LOT.CUSTOMER_CODE, dto.getCustomerCode())
                .set(LOT.PRICE, dto.getPrice())
                .set(LOT.CURRENCY_CODE, dto.getCurrencyCode())
                .set(LOT.NDS_RATE, dto.getNdsRate())
                .set(LOT.PLACE_DELIVERY, dto.getPlaceDelivery())
                .set(LOT.DATE_DELIVERY, dto.getDateDelivery() != null ? LocalDateTime.parse(dto.getDateDelivery()) : null)
                .execute();
    }

    public void update(LotDTO dto) {
        dsl.update(LOT)
                .set(LOT.LOT_NAME, dto.getLotName())
                .set(LOT.CUSTOMER_CODE, dto.getCustomerCode())
                .set(LOT.PRICE, dto.getPrice())
                .set(LOT.CURRENCY_CODE, dto.getCurrencyCode())
                .set(LOT.NDS_RATE, dto.getNdsRate())
                .set(LOT.PLACE_DELIVERY, dto.getPlaceDelivery())
                .set(LOT.DATE_DELIVERY, dto.getDateDelivery() != null ? LocalDateTime.parse(dto.getDateDelivery()) : null)
                .where(LOT.ID.eq(dto.getId()))
                .execute();
    }

    public void delete(Integer id) {
        dsl.deleteFrom(LOT)
                .where(LOT.ID.eq(id))
                .execute();
    }

    public List<LotDTO> findFilteredSorted(String lotName, String customerCode, String sortBy, String direction) {
        var query = dsl.selectFrom(LOT);
        if (lotName != null && !lotName.isEmpty()) {
            query.where(LOT.LOT_NAME.like("%" + lotName + "%"));
        }
        if (customerCode != null && !customerCode.isEmpty()) {
            query.where(LOT.CUSTOMER_CODE.eq(customerCode));
        }
        if (direction.equalsIgnoreCase("DESC")) {
            query.orderBy(org.jooq.impl.DSL.field(sortBy).desc());
        } else {
            query.orderBy(org.jooq.impl.DSL.field(sortBy).asc());
        }
        return query.fetch().map(record -> {
            LotDTO dto = new LotDTO();
            dto.setId(record.getId());
            dto.setLotName(record.getLotName());
            dto.setCustomerCode(record.getCustomerCode());
            dto.setPrice(record.getPrice());
            dto.setCurrencyCode(record.getCurrencyCode());
            dto.setNdsRate(record.getNdsRate());
            dto.setPlaceDelivery(record.getPlaceDelivery());
            dto.setDateDelivery(record.getDateDelivery() != null ? record.getDateDelivery().toString() : null);
            return dto;
        });
    }
}