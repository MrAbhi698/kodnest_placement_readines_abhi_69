import React, { useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import './ProofFooter.css';

interface ProofItem {
    id: string;
    label: string;
    checked: boolean;
    proofRequired: boolean;
    proofValue?: string;
}

export const ProofFooter: React.FC = () => {
    const [items, setItems] = useState<ProofItem[]>([
        { id: 'ui', label: 'UI Built', checked: false, proofRequired: true, proofValue: '' },
        { id: 'logic', label: 'Logic Working', checked: false, proofRequired: true, proofValue: '' },
        { id: 'test', label: 'Test Passed', checked: false, proofRequired: true, proofValue: '' },
        { id: 'deployed', label: 'Deployed', checked: false, proofRequired: true, proofValue: '' },
    ]);

    const toggleItem = (id: string) => {
        setItems(items.map(item =>
            item.id === id ? { ...item, checked: !item.checked } : item
        ));
    };

    const updateProof = (id: string, value: string) => {
        setItems(items.map(item =>
            item.id === id ? { ...item, proofValue: value } : item
        ));
    };

    return (
        <footer className="proof-footer">
            <div className="proof-footer__content">
                {items.map(item => (
                    <div key={item.id} className={`proof-item ${item.checked ? 'proof-item--checked' : ''}`}>
                        <div
                            className="proof-item__checkbox"
                            onClick={() => toggleItem(item.id)}
                        >
                            {item.checked ? <CheckSquare size={20} /> : <Square size={20} />}
                            <span className="proof-item__label">{item.label}</span>
                        </div>

                        {item.proofRequired && (
                            <div className="proof-item__input-wrapper">
                                <input
                                    type="text"
                                    placeholder="Proof link/text..."
                                    value={item.proofValue}
                                    onChange={(e) => updateProof(item.id, e.target.value)}
                                    className="proof-item__input"
                                />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </footer>
    );
};
