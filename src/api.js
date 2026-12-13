const messages = {
  'invalid secret key': 'Секретный ключ не распознан. Скопируйте его целиком.',
  'invalid ciphertext': 'Письмо повреждено. Вставьте весь текст от организатора.',
  'could not decrypt assignment': 'Не удалось открыть письмо. Проверьте, что письмо адресовано вам и ключ подходит.',
};

export async function request(path, data) {
  let response;
  try {
    response = await fetch('/api/v1/' + path, {
      method: data ? 'POST' : 'GET',
      cache: 'no-store',
      signal: AbortSignal.timeout(20000),
      ...(data && {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    });
  } catch {
    throw new Error('Нет связи с сервером. Проверьте подключение и попробуйте ещё раз.');
  }

  if (response.status === 400) {
    const reason = (await response.text()).trim();
    const row = reason.match(/^participant (\d+): invalid public key$/);
    if (row) throw new Error(`Участник №${row[1]} — проверьте публичный ключ. Его нужно скопировать целиком.`);
    throw new Error(messages[reason] || 'Проверьте введённые данные.');
  }
  if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('Сервис временно недоступен. Попробуйте ещё раз позже.');
  }
  return response.json();
}
