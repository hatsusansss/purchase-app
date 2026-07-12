import React, { useState, useEffect } from 'react';
import { customerApi } from '../services/api';
import { Customer } from '../types';

export const CustomerTable: React.FC = () => {
    const [data, setData] = useState<Customer[]>([]);
    const [filterName, setFilterName] = useState('');
    const [filterInn, setFilterInn] = useState('');
    const [sortBy, setSortBy] = useState('customer_name');
    const [sortDirection, setSortDirection] = useState<'ASC' | 'DESC'>('ASC');
    const [editing, setEditing] = useState<Customer | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const loadData = async () => {
        try {
            const res = await customerApi.getAll({ name: filterName, inn: filterInn, sortBy, direction: sortDirection });
            setData(res.data);
        } catch (error) {
            console.error('Ошибка загрузки данных:', error);
        }
    };

    useEffect(() => {
        loadData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filterName, filterInn, sortBy, sortDirection]);

    const handleDelete = async (code: string) => {
        if (window.confirm('Удалить контрагента?')) {
            await customerApi.delete(code);
            loadData();
        }
    };

    const handleSave = async (customer: Customer) => {
        if (customer.customerCode) {
            await customerApi.update(customer);
        } else {
            await customerApi.create(customer);
        }
        setEditing(null);
        setIsModalOpen(false);
        loadData();
    };

    const openEditor = (customer?: Customer) => {
        setEditing(customer || { customerCode: '', customerName: '', isOrganization: false, isPerson: false });
        setIsModalOpen(true);
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Контрагенты</h2>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                <input
                    placeholder="Фильтр по имени"
                    value={filterName}
                    onChange={(e) => setFilterName(e.target.value)}
                    style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                />
                <input
                    placeholder="Фильтр по ИНН"
                    value={filterInn}
                    onChange={(e) => setFilterInn(e.target.value)}
                    style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                />
                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                >
                    <option value="customer_name">По имени</option>
                    <option value="customer_code">По коду</option>
                    <option value="customer_inn">По ИНН</option>
                </select>
                <select
                    value={sortDirection}
                    onChange={(e) => setSortDirection(e.target.value as 'ASC' | 'DESC')}
                    style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                >
                    <option value="ASC">По возрастанию</option>
                    <option value="DESC">По убыванию</option>
                </select>
                <button onClick={() => openEditor()} style={{ padding: '8px 16px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px' }}>
                    Добавить
                </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr style={{ background: '#f0f0f0' }}>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Код</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Наименование</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>ИНН</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>КПП</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Юр.лицо</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Действия</th>
                </tr>
                </thead>
                <tbody>
                {data.map((row) => (
                    <tr key={row.customerCode}>
                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.customerCode}</td>
                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.customerName}</td>
                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.customerInn}</td>
                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.customerKpp}</td>
                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.isOrganization ? 'Да' : 'Нет'}</td>
                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                            <button onClick={() => openEditor(row)} style={{ marginRight: '8px' }}>Редактировать</button>
                            <button onClick={() => handleDelete(row.customerCode)} style={{ color: 'red' }}>Удалить</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {isModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', maxWidth: '500px', width: '100%' }}>
                        <h3>{editing?.customerCode ? 'Редактирование' : 'Добавление'}</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <input placeholder="Код" value={editing?.customerCode || ''} onChange={(e) => setEditing(prev => ({ ...prev!, customerCode: e.target.value }))} />
                            <input placeholder="Наименование" value={editing?.customerName || ''} onChange={(e) => setEditing(prev => ({ ...prev!, customerName: e.target.value }))} />
                            <input placeholder="ИНН" value={editing?.customerInn || ''} onChange={(e) => setEditing(prev => ({ ...prev!, customerInn: e.target.value }))} />
                            <input placeholder="КПП" value={editing?.customerKpp || ''} onChange={(e) => setEditing(prev => ({ ...prev!, customerKpp: e.target.value }))} />
                            <input placeholder="Юр.адрес" value={editing?.customerLegalAddress || ''} onChange={(e) => setEditing(prev => ({ ...prev!, customerLegalAddress: e.target.value }))} />
                            <input placeholder="Почтовый адрес" value={editing?.customerPostalAddress || ''} onChange={(e) => setEditing(prev => ({ ...prev!, customerPostalAddress: e.target.value }))} />
                            <input placeholder="Email" value={editing?.customerEmail || ''} onChange={(e) => setEditing(prev => ({ ...prev!, customerEmail: e.target.value }))} />
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <label><input type="checkbox" checked={editing?.isOrganization || false} onChange={(e) => setEditing(prev => ({ ...prev!, isOrganization: e.target.checked }))} /> Юр.лицо</label>
                                <label><input type="checkbox" checked={editing?.isPerson || false} onChange={(e) => setEditing(prev => ({ ...prev!, isPerson: e.target.checked }))} /> Физ.лицо</label>
                            </div>
                        </div>
                        <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                            <button onClick={() => handleSave(editing!)} style={{ background: '#28a745', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px' }}>Сохранить</button>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: '#6c757d', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px' }}>Отмена</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};