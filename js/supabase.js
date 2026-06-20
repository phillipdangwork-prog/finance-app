// ===== SUPABASE BACKEND SYNC =====

const SUPABASE_CONFIG = {
    url: 'https://qljnpezdyctdqonwcqsc.supabase.co',  // Replace with your Supabase project URL
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFsam5wZXpkeWN0ZHFvbndjcXNjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE5MTg5NzAsImV4cCI6MjA5NzQ5NDk3MH0.HvuTejKjwMqZelwng9GXtvLfMJCY-xtV5T3SODgaMKE'  // Replace with your Supabase anon key
};

let supabaseClient = null;
let currentUser = null;
let realtimeChannel = null;

// Initialize Supabase client
function initSupabase() {
    // Load Supabase library
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.39.0/dist/umd/supabase.min.js';
    script.onload = () => {
        // Initialize client
        supabaseClient = supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);

        // Check if user is already logged in
        supabaseClient.auth.getSession().then(({ data: { session } }) => {
            if (session) {
                currentUser = session.user;
                onAuthStateChange(true);
                // Start realtime sync
                setupRealtimeSync();
            }
        });

        // Listen for auth state changes
        supabaseClient.auth.onAuthStateChange((event, session) => {
            if (event === 'SIGNED_IN') {
                currentUser = session.user;
                onAuthStateChange(true);
                setupRealtimeSync();
            } else if (event === 'SIGNED_OUT') {
                currentUser = null;
                onAuthStateChange(false);
                cleanupRealtimeSync();
            }
        });

        console.log('Supabase initialized');
    };
    script.onerror = () => {
        console.error('Failed to load Supabase library');
        showToast('Lỗi tải thư viện Supabase', 'error');
    };
    document.head.appendChild(script);
}

// Sign up new user
async function signUpWithEmail(email, password) {
    try {
        const { data, error } = await supabaseClient.auth.signUp({
            email: email,
            password: password
        });

        if (error) throw error;

        // Create initial data record for new user
        if (data.user) {
            await createInitialDataRecord(data.user.id);
            showToast('Đăng ký thành công! Vui lòng kiểm tra email để xác nhận.');
        }

        return { success: true, data };
    } catch (error) {
        console.error('Sign up error:', error);
        showToast('Lỗi đăng ký: ' + error.message, 'error');
        return { success: false, error };
    }
}

// Sign in existing user
async function signInWithEmail(email, password) {
    try {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) throw error;

        showToast('Đã đăng nhập!');

        // Load data from Supabase
        await loadDataFromSupabase();

        return { success: true, data };
    } catch (error) {
        console.error('Sign in error:', error);
        showToast('Lỗi đăng nhập: ' + error.message, 'error');
        return { success: false, error };
    }
}

// Sign out
async function signOut() {
    try {
        const { error } = await supabaseClient.auth.signOut();
        if (error) throw error;

        showToast('Đã đăng xuất');
        cleanupRealtimeSync();

        // Optionally clear local data
        // clearAllData();

        return { success: true };
    } catch (error) {
        console.error('Sign out error:', error);
        showToast('Lỗi đăng xuất: ' + error.message, 'error');
        return { success: false, error };
    }
}

// Create initial data record for new user
async function createInitialDataRecord(userId) {
    const initialData = {
        transactions: [],
        debts: [],
        freelance: [],
        savings: []
    };

    try {
        const { error } = await supabaseClient
            .from('finance_data')
            .insert({
                user_id: userId,
                data: initialData,
                last_modified: new Date().toISOString(),
                device_id: getDeviceId()
            });

        if (error) throw error;
        console.log('Initial data record created');
    } catch (error) {
        console.error('Error creating initial data:', error);
    }
}

// Save data to Supabase
async function saveDataToSupabase() {
    if (!currentUser) {
        console.log('Not logged in to Supabase');
        return false;
    }

    try {
        updateSyncStatus('syncing');

        const localData = getData();
        const dataToSave = {
            transactions: localData.transactions,
            debts: localData.debts,
            freelance: localData.freelance,
            savings: localData.savings
        };

        // Check if user has existing data
        const { data: existingData, error: fetchError } = await supabaseClient
            .from('finance_data')
            .select('id')
            .eq('user_id', currentUser.id)
            .single();

        if (fetchError && fetchError.code !== 'PGRST116') {
            throw fetchError;
        }

        if (existingData) {
            // Update existing record
            const { error } = await supabaseClient
                .from('finance_data')
                .update({
                    data: dataToSave,
                    last_modified: new Date().toISOString(),
                    device_id: getDeviceId()
                })
                .eq('user_id', currentUser.id);

            if (error) throw error;
        } else {
            // Insert new record
            const { error } = await supabaseClient
                .from('finance_data')
                .insert({
                    user_id: currentUser.id,
                    data: dataToSave,
                    last_modified: new Date().toISOString(),
                    device_id: getDeviceId()
                });

            if (error) throw error;
        }

        updateSyncStatus('synced');
        console.log('Data saved to Supabase');
        return true;
    } catch (error) {
        console.error('Error saving to Supabase:', error);
        updateSyncStatus('error');
        showToast('Lỗi lưu dữ liệu lên server', 'error');
        return false;
    }
}

// Load data from Supabase
async function loadDataFromSupabase() {
    if (!currentUser) {
        console.log('Not logged in to Supabase');
        return false;
    }

    try {
        updateSyncStatus('syncing');

        const { data: remoteData, error } = await supabaseClient
            .from('finance_data')
            .select('data, last_modified, device_id')
            .eq('user_id', currentUser.id)
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                // No data found - create initial record
                console.log('No data found, creating initial record');
                await createInitialDataRecord(currentUser.id);
                updateSyncStatus('synced');
                return true;
            }
            throw error;
        }

        if (remoteData && remoteData.data) {
            // Merge remote data with local
            const currentData = getData();
            const mergedData = {
                transactions: remoteData.data.transactions || [],
                debts: remoteData.data.debts || [],
                freelance: remoteData.data.freelance || [],
                savings: remoteData.data.savings || []
            };

            setData(mergedData);
            updateSyncStatus('synced');
            console.log('Data loaded from Supabase');

            // Refresh current page
            const currentPage = document.querySelector('.page.active')?.id.replace('-page', '');
            if (currentPage && typeof initPage === 'function') {
                initPage(currentPage);
            }

            return true;
        }

        updateSyncStatus('synced');
        return false;
    } catch (error) {
        console.error('Error loading from Supabase:', error);
        updateSyncStatus('error');
        showToast('Lỗi tải dữ liệu từ server', 'error');
        return false;
    }
}

// Setup realtime sync
function setupRealtimeSync() {
    if (!currentUser || !supabaseClient) return;

    // Subscribe to changes
    realtimeChannel = supabaseClient
        .channel('finance_data_changes')
        .on(
            'postgres_changes',
            {
                event: '*',
                schema: 'public',
                table: 'finance_data',
                filter: `user_id=eq.${currentUser.id}`
            },
            (payload) => {
                console.log('Realtime update received:', payload);

                // Only update if change came from different device
                if (payload.new && payload.new.device_id !== getDeviceId()) {
                    handleRealtimeUpdate(payload.new);
                }
            }
        )
        .subscribe((status) => {
            console.log('Realtime subscription status:', status);
        });
}

// Cleanup realtime sync
function cleanupRealtimeSync() {
    if (realtimeChannel) {
        supabaseClient.removeChannel(realtimeChannel);
        realtimeChannel = null;
    }
}

// Handle realtime update from other device
function handleRealtimeUpdate(newData) {
    if (!newData || !newData.data) return;

    const mergedData = {
        transactions: newData.data.transactions || [],
        debts: newData.data.debts || [],
        freelance: newData.data.freelance || [],
        savings: newData.data.savings || []
    };

    setData(mergedData);
    showToast('Đã đồng bộ từ thiết bị khác', 'success');

    // Refresh current page
    const currentPage = document.querySelector('.page.active')?.id.replace('-page', '');
    if (currentPage && typeof initPage === 'function') {
        initPage(currentPage);
    }
}

// Auth state change handler
function onAuthStateChange(isLoggedIn) {
    updateSupabaseUI(isLoggedIn);

    if (isLoggedIn) {
        console.log('User logged in:', currentUser?.email);
    } else {
        console.log('User logged out');
    }
}

// Update sync status UI
function updateSyncStatus(status) {
    const statusElement = document.getElementById('supabaseSyncStatus');
    if (!statusElement) return;

    const statusMap = {
        'syncing': '🔄 Đang đồng bộ...',
        'synced': '✅ Đã đồng bộ',
        'error': '❌ Lỗi đồng bộ',
        'offline': '⚠️ Offline'
    };

    statusElement.textContent = statusMap[status] || '';
}

// Update Supabase UI
function updateSupabaseUI(isLoggedIn) {
    const loginSection = document.getElementById('supabaseLoginSection');
    const loggedInSection = document.getElementById('supabaseLoggedInSection');
    const userEmailElement = document.getElementById('supabaseUserEmail');

    if (isLoggedIn && currentUser) {
        if (loginSection) loginSection.style.display = 'none';
        if (loggedInSection) loggedInSection.style.display = 'block';
        if (userEmailElement) userEmailElement.textContent = currentUser.email;
    } else {
        if (loginSection) loginSection.style.display = 'block';
        if (loggedInSection) loggedInSection.style.display = 'none';
    }
}

// Get device ID (same as before)
function getDeviceId() {
    let deviceId = localStorage.getItem('device_id');
    if (!deviceId) {
        deviceId = 'device_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('device_id', deviceId);
    }
    return deviceId;
}

// Export functions
window.supabaseSync = {
    init: initSupabase,
    signUp: signUpWithEmail,
    signIn: signInWithEmail,
    signOut: signOut,
    saveData: saveDataToSupabase,
    loadData: loadDataFromSupabase,
    isLoggedIn: () => !!currentUser,
    getCurrentUser: () => currentUser
};
