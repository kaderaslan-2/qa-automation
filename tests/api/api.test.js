describe('API Integration Tests', () => {
  const API_URL = 'https://api.example.com';

  test('should fetch user data', async () => {
    const response = await fetch(`${API_URL}/users/1`);
    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('name');
  });

  test('should create new user', async () => {
    const response = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'John Doe',
        email: 'john@example.com'
      })
    });
    
    expect(response.status).toBe(201);
    const data = await response.json();
    expect(data).toHaveProperty('id');
  });

  test('should update user', async () => {
    const response = await fetch(`${API_URL}/users/1`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Jane Doe'
      })
    });
    
    expect(response.status).toBe(200);
  });

  test('should delete user', async () => {
    const response = await fetch(`${API_URL}/users/1`, {
      method: 'DELETE'
    });
    
    expect(response.status).toBe(204);
  });
});
