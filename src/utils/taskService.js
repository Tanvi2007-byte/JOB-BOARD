import { supabase } from "../supabaseClient";

// Fetch all jobs
export const getJobs = async () => {
  const { data, error } = await supabase.from("jobs").select("*");
  if (error) throw error;
  return data;
};

// Add new job
export const addJob = async (job) => {
  const { data, error } = await supabase.from("jobs").insert([job]).select();
  if (error) throw error;
  return data[0];
};

// Delete a job
export const deleteJob = async (id) => {
  const { error } = await supabase.from("jobs").delete().eq("id", id);
  if (error) throw error;
};

// Update a job
export const updateJob = async (id, updates) => {
  const { data, error } = await supabase.from("jobs").update(updates).eq("id", id).select();
  if (error) throw error;
  return data[0];
};
