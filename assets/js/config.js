const isLocalHost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const isFileProtocol = window.location.protocol === 'file:';

window.APP_CONFIG = {
    API_BASE_URL: (isLocalHost || isFileProtocol) ? 'http://localhost:8888' : '/bikestores/public',
    API_KEY: 'e8f1997c763',
    STORAGE_KEY: 'bikestores_session'
};
