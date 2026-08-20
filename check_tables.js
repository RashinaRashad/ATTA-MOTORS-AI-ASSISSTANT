const url = "https://braewjvsomkasokbdsae.supabase.co/rest/v1/?apikey=sb_publishable_jZCA5PcXRMi8cMVlbewRbA_I11JQOWM";

fetch(url)
  .then(res => res.json())
  .then(data => {
    // The keys of the definitions object are the table names/views
    const tables = Object.keys(data.definitions || {});
    console.log("TABLES FOUND IN SUPABASE:");
    console.log(tables.join(", "));
    console.log("FULL DATA DEFINITIONS:");
    console.log(data);
  })
  .catch(err => console.error(err));
