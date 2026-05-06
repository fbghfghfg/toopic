// Auth0 verzija
let auth0 = null;

async function initAuth0() {
    auth0 = await createAuth0Client({
        domain: "toopic.auth0.com",
        client_id: "47IgqktUISJorovKa3do0Z5fFdpTXM1r",
        redirect_uri: window.location.origin,
        audience: "https://toopic-api"
    });
    
    // Proveri da li se vraća sa login-a
    if (window.location.search.includes("code=")) {
        await auth0.handleRedirectCallback();
        window.history.replaceState({}, document.title, "/");
    }
    
    const isAuthenticated = await auth0.isAuthenticated();
    
    if (isAuthenticated) {
        const user = await auth0.getUser();
        showSearch({email: user.email, username: user.nickname || user.email.split('@')[0]});
    }
}

async function login() {
    await auth0.loginWithRedirect();
}

async function logout() {
    await auth0.logout({ returnTo: window.location.origin });
}

initAuth0();