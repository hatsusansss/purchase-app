package com.example.demo.repository;

import com.example.demo.dto.CustomerDTO;
import org.jooq.DSLContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;
import static jooqdata.tables.Customer.CUSTOMER;

@Repository
public class CustomerRepository {

    @Autowired
    private DSLContext dsl;

    public List<CustomerDTO> findAll() {
        return dsl.selectFrom(CUSTOMER)
                .fetch()
                .map(record -> {
                    CustomerDTO dto = new CustomerDTO();
                    dto.setCustomerCode(record.getCustomerCode());
                    dto.setCustomerName(record.getCustomerName());
                    dto.setCustomerInn(record.getCustomerInn());
                    dto.setCustomerKpp(record.getCustomerKpp());
                    dto.setCustomerLegalAddress(record.getCustomerLegalAddress());
                    dto.setCustomerPostalAddress(record.getCustomerPostalAddress());
                    dto.setCustomerEmail(record.getCustomerEmail());
                    dto.setCustomerCodeMain(record.getCustomerCodeMain());
                    dto.setIsOrganization(record.getIsOrganization());
                    dto.setIsPerson(record.getIsPerson());
                    return dto;
                });
    }

    public CustomerDTO findByCode(String code) {
        var record = dsl.selectFrom(CUSTOMER)
                .where(CUSTOMER.CUSTOMER_CODE.eq(code))
                .fetchOne();
        if (record == null) return null;
        CustomerDTO dto = new CustomerDTO();
        dto.setCustomerCode(record.getCustomerCode());
        dto.setCustomerName(record.getCustomerName());
        dto.setCustomerInn(record.getCustomerInn());
        dto.setCustomerKpp(record.getCustomerKpp());
        dto.setCustomerLegalAddress(record.getCustomerLegalAddress());
        dto.setCustomerPostalAddress(record.getCustomerPostalAddress());
        dto.setCustomerEmail(record.getCustomerEmail());
        dto.setCustomerCodeMain(record.getCustomerCodeMain());
        dto.setIsOrganization(record.getIsOrganization());
        dto.setIsPerson(record.getIsPerson());
        return dto;
    }

    public void insert(CustomerDTO dto) {
        dsl.insertInto(CUSTOMER)
                .set(CUSTOMER.CUSTOMER_CODE, dto.getCustomerCode())
                .set(CUSTOMER.CUSTOMER_NAME, dto.getCustomerName())
                .set(CUSTOMER.CUSTOMER_INN, dto.getCustomerInn())
                .set(CUSTOMER.CUSTOMER_KPP, dto.getCustomerKpp())
                .set(CUSTOMER.CUSTOMER_LEGAL_ADDRESS, dto.getCustomerLegalAddress())
                .set(CUSTOMER.CUSTOMER_POSTAL_ADDRESS, dto.getCustomerPostalAddress())
                .set(CUSTOMER.CUSTOMER_EMAIL, dto.getCustomerEmail())
                .set(CUSTOMER.CUSTOMER_CODE_MAIN, dto.getCustomerCodeMain())
                .set(CUSTOMER.IS_ORGANIZATION, dto.getIsOrganization())
                .set(CUSTOMER.IS_PERSON, dto.getIsPerson())
                .execute();
    }

    public void update(CustomerDTO dto) {
        dsl.update(CUSTOMER)
                .set(CUSTOMER.CUSTOMER_NAME, dto.getCustomerName())
                .set(CUSTOMER.CUSTOMER_INN, dto.getCustomerInn())
                .set(CUSTOMER.CUSTOMER_KPP, dto.getCustomerKpp())
                .set(CUSTOMER.CUSTOMER_LEGAL_ADDRESS, dto.getCustomerLegalAddress())
                .set(CUSTOMER.CUSTOMER_POSTAL_ADDRESS, dto.getCustomerPostalAddress())
                .set(CUSTOMER.CUSTOMER_EMAIL, dto.getCustomerEmail())
                .set(CUSTOMER.CUSTOMER_CODE_MAIN, dto.getCustomerCodeMain())
                .set(CUSTOMER.IS_ORGANIZATION, dto.getIsOrganization())
                .set(CUSTOMER.IS_PERSON, dto.getIsPerson())
                .where(CUSTOMER.CUSTOMER_CODE.eq(dto.getCustomerCode()))
                .execute();
    }

    public void delete(String code) {
        dsl.deleteFrom(CUSTOMER)
                .where(CUSTOMER.CUSTOMER_CODE.eq(code))
                .execute();
    }

    public List<CustomerDTO> findFilteredSorted(String name, String inn, String sortBy, String direction) {
        var query = dsl.selectFrom(CUSTOMER);
        if (name != null && !name.isEmpty()) {
            query.where(CUSTOMER.CUSTOMER_NAME.like("%" + name + "%"));
        }
        if (inn != null && !inn.isEmpty()) {
            query.where(CUSTOMER.CUSTOMER_INN.eq(inn));
        }
        if (direction.equalsIgnoreCase("DESC")) {
            query.orderBy(org.jooq.impl.DSL.field(sortBy).desc());
        } else {
            query.orderBy(org.jooq.impl.DSL.field(sortBy).asc());
        }
        return query.fetch().map(record -> {
            CustomerDTO dto = new CustomerDTO();
            dto.setCustomerCode(record.getCustomerCode());
            dto.setCustomerName(record.getCustomerName());
            dto.setCustomerInn(record.getCustomerInn());
            dto.setCustomerKpp(record.getCustomerKpp());
            dto.setCustomerLegalAddress(record.getCustomerLegalAddress());
            dto.setCustomerPostalAddress(record.getCustomerPostalAddress());
            dto.setCustomerEmail(record.getCustomerEmail());
            dto.setCustomerCodeMain(record.getCustomerCodeMain());
            dto.setIsOrganization(record.getIsOrganization());
            dto.setIsPerson(record.getIsPerson());
            return dto;
        });
    }
}