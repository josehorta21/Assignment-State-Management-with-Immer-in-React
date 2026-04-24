import { useImmer } from 'use-immer';
import './ShoppingListWithImmer.css';

function ShoppingListWithImmer() {
  // State initialized with useImmer — array of item objects
  // Each item has: id, name, quantity, details { category, notes }
  const [shoppingList, updateShoppingList] = useImmer([
    {
      id: 1,
      name: 'Apples',
      quantity: 6,
      details: {
        category: 'Produce',
        notes: 'Prefer Fuji or Honeycrisp',
      },
    },
    {
      id: 2,
      name: 'Almond Milk',
      quantity: 2,
      details: {
        category: 'Dairy',
        notes: 'Unsweetened only',
      },
    },
  ]);

  // Input state for the add form
  const [newName, setNewName] = useImmer('');
  const [newQuantity, setNewQuantity] = useImmer(1);
  const [newCategory, setNewCategory] = useImmer('');
  const [newNotes, setNewNotes] = useImmer('');

  // addItem — pushes a new item object onto the draft array
  const addItem = () => {
    if (!newName.trim()) return;

    updateShoppingList((draft) => {
      draft.push({
        id: Date.now(),
        name: newName.trim(),
        quantity: Number(newQuantity),
        details: {
          category: newCategory.trim(),
          notes: newNotes.trim(),
        },
      });
    });

    // Reset form
    setNewName('');
    setNewQuantity(1);
    setNewCategory('');
    setNewNotes('');
  };

  // updateItem — locates item by id in the draft and mutates its properties directly
  const updateItem = (id, field, value) => {
    updateShoppingList((draft) => {
      const item = draft.find((i) => i.id === id);
      if (!item) return;

      // Handle nested details fields (e.g. "details.notes")
      if (field.startsWith('details.')) {
        const key = field.split('.')[1];
        item.details[key] = value;
      } else {
        item[field] = field === 'quantity' ? Number(value) : value;
      }
    });
  };

  // removeItem — filters the item out by id using splice on the draft
  const removeItem = (id) => {
    updateShoppingList((draft) => {
      const index = draft.findIndex((i) => i.id === id);
      if (index !== -1) draft.splice(index, 1);
    });
  };

  return (
    <div className="sl-container">
      <h1 className="sl-title">🛒 Shopping List</h1>
      <p className="sl-subtitle">Managed with <code>useImmer</code></p>

      {/* ── Add item form ───────────────────── */}
      <div className="sl-form">
        <h2 className="sl-form-title">Add New Item</h2>

        <div className="sl-form-row">
          <div className="sl-field">
            <label>Name</label>
            <input
              type="text"
              placeholder="e.g. Bananas"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addItem()}
            />
          </div>
          <div className="sl-field sl-field--sm">
            <label>Quantity</label>
            <input
              type="number"
              min="1"
              value={newQuantity}
              onChange={(e) => setNewQuantity(e.target.value)}
            />
          </div>
        </div>

        <div className="sl-form-row">
          <div className="sl-field">
            <label>Category</label>
            <input
              type="text"
              placeholder="e.g. Produce"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
          </div>
          <div className="sl-field">
            <label>Notes</label>
            <input
              type="text"
              placeholder="Optional notes"
              value={newNotes}
              onChange={(e) => setNewNotes(e.target.value)}
            />
          </div>
        </div>

        <button className="sl-add-btn" onClick={addItem}>
          + Add Item
        </button>
      </div>

      {/* ── Item list ───────────────────────── */}
      {shoppingList.length === 0 ? (
        <p className="sl-empty">No items yet. Add one above!</p>
      ) : (
        <ul className="sl-list">
          {shoppingList.map((item) => (
            <li key={item.id} className="sl-item">
              <div className="sl-item-header">
                <input
                  className="sl-inline-input sl-inline-input--name"
                  value={item.name}
                  onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                />
                <div className="sl-item-qty">
                  <span>Qty:</span>
                  <input
                    className="sl-inline-input sl-inline-input--qty"
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                  />
                </div>
                <button
                  className="sl-remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>

              <div className="sl-item-details">
                <div className="sl-detail-field">
                  <span className="sl-detail-label">Category</span>
                  <input
                    className="sl-inline-input"
                    value={item.details.category}
                    placeholder="—"
                    onChange={(e) => updateItem(item.id, 'details.category', e.target.value)}
                  />
                </div>
                <div className="sl-detail-field">
                  <span className="sl-detail-label">Notes</span>
                  <input
                    className="sl-inline-input"
                    value={item.details.notes}
                    placeholder="—"
                    onChange={(e) => updateItem(item.id, 'details.notes', e.target.value)}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ShoppingListWithImmer;
