import React, { useState, useEffect } from 'react';
import { lotApi } from '../services/api';
import { Lot } from '../types';

export const LotTable: React.FC = () => {
    const [data, setData] = useState<Lot[]>([]);
    const [filterLotName, setFilterLotName] = useState('');
    const [filterCustomerCode, setFilterCustomerCode] = useState('');
    const [sortBy, setSortBy] = useState('id');
    const [sortDirection, setSortDirection] = useState<'ASC' | 'DESC'>('ASC');
    const [editing, setEditing] = useState<Lot | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const loadData = async () => {
        try {
            const res = await lotApi.getAll({ lotName: filterLotName, customerCode: filterCustomerCode, sortBy, direction: sortDirection });
            setData(res.data);
        } catch (error) {
            console.error('Ошибка загрузки данных:', error);
        }
    };

    useEffect(() => {
        loadData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filterLotName, filterCustomerCode, sortBy, sortDirection]);

    const handleDelete = async (id: number) => {
        if (window.confirm('Удалить лот?')) {
            await lotApi.delete(id);
            loadData();
        }
    };

    const handleSave = async (lot: Lot) => {
        if (lot.id) {
            await lotApi.update(lot);
        } else {
            await lotApi.create(lot);
        }
        setEditing(null);
        setIsModalOpen(false);
        loadData();
    };

    const openEditor = (lot?: Lot) => {
        setEditing(lot || { lotName: '', customerCode: '', price: 0, currencyCode: 'RUB', ndsRate: 'Без НДС' });
        setIsModalOpen(true);
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Лоты</h2>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                <input
                    placeholder="Фильтр по названию"
                    value={filterLotName}
                    onChange={(e) => setFilterLotName(e.target.value)}
                    style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                />
                <input
                    placeholder="Фильтр по коду контрагента"
                    value={filterCustomerCode}
                    onChange={(e) => setFilterCustomerCode(e.target.value)}
                    style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                />
                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                >
                    <option value="id">По ID</option>
                    <option value="lotName">По названию</option>
                    <option value="price">По цене</option>
                    <option value="customerCode">По коду контрагента</option>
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
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>ID</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Наименование</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Код контрагента</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Цена</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Действия</th>
                </tr>
                </thead>
                <tbody>
                {data.map((row) => (
                    <tr key={row.id}>
                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.id}</td>
                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.lotName}</td>
                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.customerCode}</td>
                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.price}</td>
                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                            <button onClick={() => openEditor(row)} style={{ marginRight: '8px' }}>Редактировать</button>
                            <button onClick={() => row.id && handleDelete(row.id)} style={{ color: 'red' }}>Удалить</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {isModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', maxWidth: '500px', width: '100%' }}>
                        <h3>{editing?.id ? 'Редактирование' : 'Добавление'}</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <input placeholder="Наименование" value={editing?.lotName || ''} onChange={(e) => setEditing(prev => ({ ...prev!, lotName: e.target.value }))} />
                            <input placeholder="Код контрагента" value={editing?.customerCode || ''} onChange={(e) => setEditing(prev => ({ ...prev!, customerCode: e.target.value }))} />
                            <input placeholder="Цена" type="number" value={editing?.price || ''} onChange={(e) => setEditing(prev => ({ ...prev!, price: parseFloat(e.target.value) || 0 }))} />
                            <select value={editing?.currencyCode || 'RUB'} onChange={(e) => setEditing(prev => ({ ...prev!, currencyCode: e.target.value as 'RUB' | 'USD' | 'EUR' }))}>
                                <option value="RUB">RUB</option>
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                            </select>
                            <select value={editing?.ndsRate || 'Без НДС'} onChange={(e) => setEditing(prev => ({ ...prev!, ndsRate: e.target.value as 'Без НДС' | '18%' | '20%' }))}>
                                <option value="Без НДС">Без НДС</option>
                                <option value="18%">18%</option>
                                <option value="20%">20%</option>
                            </select>
                            <input placeholder="Грузополучатель" value={editing?.placeDelivery || ''} onChange={(e) => setEditing(prev => ({ ...prev!, placeDelivery: e.target.value }))} />
                            <input placeholder="Дата доставки (ISO)" value={editing?.dateDelivery || ''} onChange={(e) => setEditing(prev => ({ ...prev!, dateDelivery: e.target.value }))} />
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