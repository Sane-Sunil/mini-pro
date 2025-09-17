import { useEffect, useState } from 'react';

const styles = {
  body:{
    overflowX: 'hidden',
    overflowY: 'hidden',
    scroll: 'hidden',
  },
  container: {
    minHeight: '100%',
    width: '100vw',
    background: 'linear-gradient(135deg, #232526 0%, #414345 100%)',
    padding: '0',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    boxSizing: 'border-box',
    overflowX: 'hidden',
  },
  card: {
    background: 'rgba(30, 32, 34, 0.98)',
    color: '#f8f8f8',
    borderRadius: '16px',
    padding: '32px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.05)',
    marginBottom: '24px',
    width: '100%',
    boxSizing: 'border-box',
    minHeight: '100vh'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    paddingBottom: '16px',
    borderBottom: '2px solid #333'
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #43cea2 0%, #185a9d 100%)',
    color: 'white',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'unset',
    margin: '1rem',
    textAlign: 'center'
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    color: '#f8f8f8'
  },
  badge: {
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '0.875rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    color: 'white'
  },
  adminBadge: {
    background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
    color: 'white'
  },
  userBadge: {
    background: 'linear-gradient(135deg, #43cea2 0%, #185a9d 100%)',
    color: 'white'
  },
  button: {
    padding: '12px 24px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    color: 'white',
  },
  primaryButton: {
    background: 'linear-gradient(135deg, #43cea2 0%, #185a9d 100%)',
    color: 'white',
  },
  dangerButton: {
    background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
    color: 'white',
  },
  secondaryButton: {
    background: 'rgba(30, 32, 34, 0.9)',
    color: '#f8f8f8',
    border: '2px solid #444',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    background: 'rgba(30, 32, 34, 0.98)',
    color: '#f8f8f8',
  },
  tableHeader: {
    background: 'linear-gradient(135deg, #232526 0%, #414345 100%)',
    color: '#f8f8f8',
    padding: '16px',
    textAlign: 'left',
    fontWeight: '600',
    fontSize: '0.875rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  tableCell: {
    padding: '16px',
    borderBottom: '1px solid #333',
    fontSize: '0.875rem',
    color: '#f8f8f8',
  },
  tableRow: {
    transition: 'background-color 0.3s ease',
    background: 'rgba(30, 32, 34, 0.98)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    maxWidth: '400px',
    margin: '0 auto'
  },
  input: {
    padding: '16px',
    borderRadius: '8px',
    border: '2px solid #444',
    fontSize: '1rem',
    transition: 'border-color 0.3s ease',
    background: '#232526',
    color: '#f8f8f8',
  },
  select: {
    padding: '16px',
    borderRadius: '8px',
    border: '2px solid #444',
    fontSize: '1rem',
    background: '#232526',
    color: '#f8f8f8',
    cursor: 'pointer'
  },
  checkboxContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  checkbox: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
    color: '#f8f8f8',
  },
  checkboxInput: {
    width: '18px',
    height: '18px',
    accentColor: '#43cea2',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '24px',
    color: '#f8f8f8',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
    marginTop: '24px'
  },
  statCard: {
    background: 'linear-gradient(135deg, #232526 0%, #414345 100%)',
    color: '#f8f8f8',
    padding: '24px',
    borderRadius: '12px',
    textAlign: 'center'
  },
  statValue: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#f8f8f8',
    marginBottom: '8px'
  },
  statLabel: {
    fontSize: '0.875rem',
    opacity: '0.9',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    color: '#f8f8f8',
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '200px',
    fontSize: '1.125rem',
    color: '#f8f8f8',
  },
  error: {
    background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
    color: 'white',
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '16px'
  },
  tableWrapper: {
    width: '100%',
    overflowX: 'auto',
  },
};

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState(null);
  const [data, setData] = useState(null);
  const [users, setUsers] = useState([]);
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState(null);
  const [addUserForm, setAddUserForm] = useState({ username: '', password: '', role: 'user' });
  const [editUserId, setEditUserId] = useState(null);
  const [editUserForm, setEditUserForm] = useState({ username: '', password: '', role: 'user' });
  const [allNodes, setAllNodes] = useState([]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(true)); // Always use dark mode
  }, []);

  // Fetch session info
  const fetchSession = () => {
    setLoading(true);
    fetch('/api/session.php')
      .then((res) => res.json())
      .then((json) => {
        setSession(json.authenticated ? json.user : null);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  // Fetch sensor data
  const fetchData = () => {
    fetch('/api/get_sensor_data.php')
      .then(async (res) => {
        const text = await res.text();
        try {
          const json = JSON.parse(text);
          if (json.success) {
            setData(json.data);
            setError(null);
          } else {
            setError(json.error || 'Unknown error');
            setData(null);
          }
        } catch (e) {
          setError('Invalid JSON: ' + text);
          setData(null);
        }
      })
      .catch((err) => {
        setError(err.message);
        setData(null);
      });
  };

  // User management: fetch users
  const fetchUsers = () => {
    setUserLoading(true);
    fetch('/api/users.php?nodes=1')
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          const usersWithNodes = json.users.map(u => ({
            ...u,
            nodes: Array.isArray(u.nodes)
              ? u.nodes
              : u.nodes
                ? typeof u.nodes === 'string'
                  ? [u.nodes]
                  : []
                : []
          }));
          setUsers(usersWithNodes);
          setUserError(null);
        } else {
          setUserError(json.error || 'Failed to fetch users');
        }
      })
      .catch((err) => setUserError(err.message))
      .finally(() => setUserLoading(false));
  };

  // Add user
  const handleAddUser = (e) => {
    e.preventDefault();
    setUserLoading(true);
    fetch('/api/users.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(addUserForm),
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setAddUserForm({ username: '', password: '', role: 'user' });
          fetchUsers();
        } else {
          setUserError(json.error || 'Failed to add user');
        }
      })
      .catch((err) => setUserError(err.message))
      .finally(() => setUserLoading(false));
  };

  // Edit user (open form)
  const openEditUser = (user) => {
    setEditUserId(user.id);
    setEditUserForm({ username: user.username, password: '', role: user.role });
  };

  // Edit user (submit)
  const handleEditUser = (e) => {
    e.preventDefault();
    setUserLoading(true);
    fetch('/api/users.php', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: editUserId, ...editUserForm }),
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setEditUserId(null);
          setEditUserForm({ username: '', password: '', role: 'user' });
          fetchUsers();
        } else {
          setUserError(json.error || 'Failed to edit user');
        }
      })
      .catch((err) => setUserError(err.message))
      .finally(() => setUserLoading(false));
  };

  // Delete user
  const handleDeleteUser = (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    setUserLoading(true);
    fetch('/api/users.php', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          fetchUsers();
        } else {
          setUserError(json.error || 'Failed to delete user');
        }
      })
      .catch((err) => setUserError(err.message))
      .finally(() => setUserLoading(false));
  };

  // Fetch all node_ids for admin node assignment UI
  const fetchAllNodes = () => {
    fetch('/api/get_sensor_data.php')
      .then(res => res.json())
      .then(json => {
        if (json.success && Array.isArray(json.data)) {
          const nodes = Array.from(new Set(json.data.map(row => row.node_id))).filter(Boolean);
          setAllNodes(nodes);
        }
      });
  };

  // Assign nodes to user
  const handleAssignNodes = (userId, nodeIds) => {
    setUserLoading(true);
    fetch('/api/users.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assign_nodes: true, user_id: userId, node_ids: nodeIds }),
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) fetchUsers();
        else setUserError(json.error || 'Failed to assign nodes');
      })
      .catch(err => setUserError(err.message))
      .finally(() => setUserLoading(false));
  };

  useEffect(() => {
    fetchSession();
  }, []);

  // Polling for data every 5 seconds when logged in
  useEffect(() => {
    if (session) {
      fetchData(); // initial fetch
      const interval = setInterval(fetchData, 1000); // fetch every 5 seconds
      if (session.role === 'admin') {
        fetchUsers();
        fetchAllNodes();
      }
      return () => clearInterval(interval);
    } else {
      setData(null);
    }
  }, [session]);

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);
    fetch('/api/login.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(loginForm),
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setSession(json.user);
          setLoginForm({ username: '', password: '' });
          setLoginError(null);
        } else {
          setLoginError(json.error || 'Login failed');
        }
      })
      .catch((err) => setLoginError(err.message))
      .finally(() => setLoginLoading(false));
  };

  // Handle logout
  const handleLogout = () => {
    setLoading(true);
    fetch('/api/logout.php', { method: 'POST' })
      .then((res) => res.json())
      .then(() => {
        setSession(null);
        setData(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  // Admin-only: handle delete (stub)
  const handleDelete = (row) => {
    alert(`Delete row with node_id: ${row.node_id}, timestamp: ${row.timestamp}`);
  };

  if (loading) return (
    <div style={styles.container}>
      <div style={styles.loading}>Loading...</div>
    </div>
  );

  if (!session) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Weather Dashboard</h2>
          <form onSubmit={handleLogin} style={styles.form}>
            <input
              type="text"
              placeholder="Username"
              value={loginForm.username}
              onChange={e => setLoginForm(f => ({ ...f, username: e.target.value }))}
              required
              style={styles.input}
            />
            <input
              type="password"
              placeholder="Password"
              value={loginForm.password}
              onChange={e => setLoginForm(f => ({ ...f, password: e.target.value }))}
              required
              style={styles.input}
            />
            <button 
              type="submit" 
              disabled={loginLoading} 
              style={{...styles.button, ...styles.primaryButton}}
            >
              {loginLoading ? 'Signing In...' : 'Sign In'}
            </button>
            {loginError && <div style={styles.error}>{loginError}</div>}
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Weather Dashboard</h1>
          <div style={styles.userInfo}>
            <span>Welcome, <strong>{session.username}</strong></span>
            <span style={{
              ...styles.badge,
              ...(session.role === 'admin' ? styles.adminBadge : styles.userBadge)
            }}>
              {session.role === 'admin' ? 'Admin' : 'User'}
            </span>
            <button 
              onClick={handleLogout} 
              style={{...styles.button, ...styles.secondaryButton}}
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div style={styles.grid}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{data ? data.length : 0}</div>
            <div style={styles.statLabel}>Data Points</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>
              {data && data.length > 0 ? data[0].temperature + '°C' : 'N/A'}
            </div>
            <div style={styles.statLabel}>Latest Temperature</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>
              {data && data.length > 0 ? data[0].humidity + '%' : 'N/A'}
            </div>
            <div style={styles.statLabel}>Latest Humidity</div>
          </div>
        </div>

        {/* Admin-only: Delete all weather data button */}
        {session.role === 'admin' && (
          <div style={{ marginBottom: '24px', marginTop: '24px' }}>
            <button
              style={{...styles.button, ...styles.dangerButton}}
              onClick={() => {  
                if (window.confirm('Are you sure you want to delete ALL weather data? This cannot be undone.')) {
                  fetch('/api/delete_all_sensor_data.php', { method: 'POST' })
                    .then(res => res.json())
                    .then(json => {
                      if (json.success) {
                        alert('All weather data deleted.');
                        fetchData();
                      } else {
                        alert('Error: ' + (json.error || 'Failed to delete all data'));
                      }
                    })
                    .catch(err => alert('Error: ' + err.message));
                }
              }}
            >
              Delete All Weather Data
            </button>
          </div>
        )}

        {error && <div style={styles.error}>Error: {error}</div>}
        
        {data && (
          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>Sensor Data</h2>
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.tableHeader}>Node ID</th>
                    <th style={styles.tableHeader}>User ID</th>
                    <th style={styles.tableHeader}>Temperature</th>
                    <th style={styles.tableHeader}>Humidity</th>
                    <th style={styles.tableHeader}>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, idx) => (
                    <tr key={idx} style={styles.tableRow}>
                      <td style={styles.tableCell}>{row.node_id}</td>
                      <td style={styles.tableCell}>{row.user_id}</td>
                      <td style={styles.tableCell}>{row.temperature}°C</td>
                      <td style={styles.tableCell}>{row.humidity}%</td>
                      <td style={styles.tableCell}>{row.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Admin-only User Management Section */}
        {session.role === 'admin' && (
          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>User Management</h2>
            {userError && <div style={styles.error}>{userError}</div>}
            
            <form onSubmit={handleAddUser} style={{...styles.form, maxWidth: 'none', flexDirection: 'row', gap: '12px', marginBottom: '24px'}}>
              <input
                type="text"
                placeholder="Username"
                value={addUserForm.username}
                onChange={e => setAddUserForm(f => ({ ...f, username: e.target.value }))}
                required
                style={{...styles.input, flex: 1}}
              />
              <input
                type="password"
                placeholder="Password"
                value={addUserForm.password}
                onChange={e => setAddUserForm(f => ({ ...f, password: e.target.value }))}
                required
                style={{...styles.input, flex: 1}}
              />
              <select
                value={addUserForm.role}
                onChange={e => setAddUserForm(f => ({ ...f, role: e.target.value }))}
                style={{...styles.select, flex: 1}}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
              <button type="submit" disabled={userLoading} style={{...styles.button, ...styles.primaryButton}}>
                Add User
              </button>
            </form>

            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.tableHeader}>ID</th>
                    <th style={styles.tableHeader}>Username</th>
                    <th style={styles.tableHeader}>Role</th>
                    <th style={styles.tableHeader}>Created At</th>
                    <th style={styles.tableHeader}>Nodes</th>
                    <th style={styles.tableHeader}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} style={styles.tableRow}>
                      <td style={styles.tableCell}>{user.id}</td>
                      <td style={styles.tableCell}>
                        {editUserId === user.id ? (
                          <form onSubmit={handleEditUser} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <input
                              type="text"
                              value={editUserForm.username}
                              onChange={e => setEditUserForm(f => ({ ...f, username: e.target.value }))}
                              required
                              style={{...styles.input, padding: '8px', fontSize: '0.875rem'}}
                            />
                            <input
                              type="password"
                              placeholder="New password"
                              value={editUserForm.password}
                              onChange={e => setEditUserForm(f => ({ ...f, password: e.target.value }))}
                              style={{...styles.input, padding: '8px', fontSize: '0.875rem'}}
                            />
                            <select
                              value={editUserForm.role}
                              onChange={e => setEditUserForm(f => ({ ...f, role: e.target.value }))}
                              style={{...styles.select, padding: '8px', fontSize: '0.875rem'}}
                            >
                              <option value="user">User</option>
                              <option value="admin">Admin</option>
                            </select>
                            <button type="submit" style={{...styles.button, ...styles.primaryButton, padding: '8px 16px', fontSize: '0.75rem'}}>
                              Save
                            </button>
                            <button type="button" onClick={() => setEditUserId(null)} style={{...styles.button, ...styles.secondaryButton, padding: '8px 16px', fontSize: '0.75rem'}}>
                              Cancel
                            </button>
                          </form>
                        ) : (
                          <span>{user.username}</span>
                        )}
                      </td>
                      <td style={styles.tableCell}>{editUserId === user.id ? null : user.role}</td>
                      <td style={styles.tableCell}>{user.created_at}</td>
                      <td style={styles.tableCell}>
                        <div style={styles.checkboxContainer}>
                          {allNodes.map(node => (
                            <label key={node} style={styles.checkbox}>
                              <input
                                type="checkbox"
                                checked={user.nodes && user.nodes.includes(node)}
                                onChange={e => {
                                  const newNodes = user.nodes && user.nodes.includes(node)
                                    ? user.nodes.filter(n => n !== node)
                                    : [...(user.nodes || []), node];
                                  handleAssignNodes(user.id, newNodes);
                                }}
                                style={styles.checkboxInput}
                              />
                              <span>{node}</span>
                            </label>
                          ))}
                        </div>
                      </td>
                      <td style={styles.tableCell}>
                        {editUserId === user.id ? null : (
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => openEditUser(user)} style={{...styles.button, ...styles.secondaryButton, padding: '8px 16px', fontSize: '0.75rem'}}>
                              Edit
                            </button>
                            <button onClick={() => handleDeleteUser(user.id)} style={{...styles.button, ...styles.dangerButton, padding: '8px 16px', fontSize: '0.75rem'}}>
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
