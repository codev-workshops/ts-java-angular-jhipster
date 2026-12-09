package io.github.jhipster.sample.service;

import io.github.jhipster.sample.domain.Invoice;
import io.github.jhipster.sample.repository.InvoiceRepository;
import java.util.List;
import java.util.Optional;
import java.util.function.Consumer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Service Implementation for managing {@link io.github.jhipster.sample.domain.Invoice}.
 */
@Service
@Transactional
public class InvoiceService {

    private static final Logger LOG = LoggerFactory.getLogger(InvoiceService.class);

    private final InvoiceRepository invoiceRepository;

    public InvoiceService(InvoiceRepository invoiceRepository) {
        this.invoiceRepository = invoiceRepository;
    }

    /**
     * Save an invoice.
     *
     * @param invoice the entity to save.
     * @return the persisted entity.
     */
    public Invoice save(Invoice invoice) {
        LOG.debug("Request to save Invoice : {}", invoice);
        if (invoice.getDeleted() == null) {
            invoice.setDeleted(false);
        }
        return invoiceRepository.save(invoice);
    }

    /**
     * Update an invoice.
     *
     * @param invoice the entity to save.
     * @return the persisted entity.
     */
    public Invoice update(Invoice invoice) {
        LOG.debug("Request to update Invoice : {}", invoice);
        if (invoice.getDeleted() == null) {
            invoice.setDeleted(false);
        }
        return invoiceRepository.save(invoice);
    }

    /**
     * Partially update an invoice.
     *
     * @param invoice the entity to update partially.
     * @return the persisted entity.
     */
    public Optional<Invoice> partialUpdate(Invoice invoice) {
        LOG.debug("Request to partially update Invoice : {}", invoice);

        return invoiceRepository
            .findByIdAndDeletedFalse(invoice.getId())
            .map(existingInvoice -> {
                updateIfPresent(existingInvoice::setNumber, invoice.getNumber());
                updateIfPresent(existingInvoice::setDate, invoice.getDate());
                updateIfPresent(existingInvoice::setDueDate, invoice.getDueDate());
                updateIfPresent(existingInvoice::setAmount, invoice.getAmount());
                updateIfPresent(existingInvoice::setStatus, invoice.getStatus());
                updateIfPresent(existingInvoice::setBankAccount, invoice.getBankAccount());

                return existingInvoice;
            })
            .map(invoiceRepository::save);
    }

    /**
     * Get all active (non-deleted) invoices.
     *
     * @return the list of entities.
     */
    @Transactional(readOnly = true)
    public List<Invoice> findAll() {
        LOG.debug("Request to get all Invoices");
        return invoiceRepository.findAllByDeletedFalse();
    }

    /**
     * Get all active (non-deleted) invoices with eager load of relationships.
     *
     * @return the list of entities.
     */
    @Transactional(readOnly = true)
    public List<Invoice> findAllWithEagerRelationships() {
        return invoiceRepository.findAllWithEagerRelationships();
    }

    /**
     * Get one active (non-deleted) invoice by id.
     *
     * @param id the id of the entity.
     * @return the entity.
     */
    @Transactional(readOnly = true)
    public Optional<Invoice> findOne(Long id) {
        LOG.debug("Request to get Invoice : {}", id);
        return invoiceRepository.findOneWithEagerRelationships(id);
    }

    /**
     * Check whether an active (non-deleted) invoice exists by id.
     *
     * @param id the id of the entity.
     * @return true if an active invoice exists with the given id.
     */
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return invoiceRepository.existsByIdAndDeletedFalse(id);
    }

    /**
     * Soft-delete the invoice by id.
     *
     * @param id the id of the entity.
     */
    public void delete(Long id) {
        LOG.debug("Request to soft delete Invoice : {}", id);
        invoiceRepository
            .findByIdAndDeletedFalse(id)
            .ifPresent(invoice -> {
                invoice.setDeleted(true);
                invoiceRepository.save(invoice);
            });
    }

    private <T> void updateIfPresent(Consumer<T> setter, T value) {
        if (value != null) {
            setter.accept(value);
        }
    }
}
