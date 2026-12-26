// Cầu nối với iPhone: giữ tiến độ trong bộ nhớ app và báo hết giờ chơi kể cả khi con đang ở app khác.
{
  const C = window.Capacitor, Kho = C.registerPlugin('Preferences'), Bao = C.registerPlugin('LocalNotifications');
  const thu = f => f().catch(() => {});
  window.APP = {
    luu: j => thu(async () => Kho.set({ key: 'toan9', value: j })),
    hen: t => thu(async () => { const q = await Bao.requestPermissions(); if (q.display !== 'granted') return; await Bao.schedule({ notifications: [{ id: 20, title: 'Hết giờ chơi rồi', body: 'Con cất điện thoại và báo bố mẹ nhé.', sound: 'default', schedule: { at: new Date(t) } }] }); }),
    huy: () => thu(async () => Bao.cancel({ notifications: [{ id: 20 }] })),
  };
}
