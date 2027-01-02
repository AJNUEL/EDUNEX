// =====================================
// EDUNEX SUPABASE CONNECTION
// =====================================

const SUPABASE_URL = "https://hvxwlyebsqmhprydalqd.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_nm8YbAn5xe-2KcJwXOqIHg_UjnhWrL5";

const edunexSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("EDUNEX connected to Supabase!");
// EDUNEX CONNECTION TEST

edunexSupabase
    .from("resources")
    .select("id")
    .limit(1)
    .then(({ data, error }) => {
        if (error) {
            alert("Supabase connection issue: " + error.message);
        } else {
            alert("EDUNEX successfully connected to Supabase!");
        }
    });