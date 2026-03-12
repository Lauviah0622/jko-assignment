const orgs = [
  {
    id: 1,
    name: '公益團體名稱公益團體名稱公益團體',
    summary: '團體簡介團體簡介團體簡介團體簡介團體',
    logo: 'https://via.placeholder.com/56?text=Logo',
  },
  {
    id: 2,
    name: '慈善組織名稱慈善組織名稱',
    summary: '這裡是簡短介紹文字，說明這個團體在做什麽及其使命。',
    logo: 'https://via.placeholder.com/56?text=圖',
  },
  {
    id: 3,
    name: '社福團體名稱',
    summary: '另一個團體的簡介，讓設計可以容納多行文字。',
    logo: 'https://via.placeholder.com/56?text=愛',
  },
];

export const Item = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-4">
      {orgs.map((org) => (
        <article
          key={org.id}
          className="grid grid-cols-[56px_1fr] gap-3 items-start bg-white border border-slate-200 rounded-xl p-3 shadow-sm"
        >
          <img
            className="w-14 h-14 rounded-lg object-cover bg-slate-100"
            src={org.logo}
            alt={`${org.name} logo`}
          />
          <div className="grid gap-1">
            <div className="text-sm font-bold text-slate-900">{org.name}</div>
            <div className="text-xs text-slate-500 leading-snug">
              {org.summary}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};
