const env = {

  ENV:
    import.meta.env.VITE_ENV ||

    "development",

  AGENT_API_URL:
    import.meta.env.VITE_AGENT_API_URL ||

    "http://localhost:5001/api",

  USER_API_URL:
    import.meta.env.VITE_USER_API_URL ||

    "https://localhost:7101/api",

  DIGITAL_API_URL:
    import.meta.env.VITE_DIGITAL_API_URL ||

    "http://localhost:5002/api",
};

export default env;