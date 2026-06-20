import API from "@/lib/api";

export const getAllProjects = async () => {
    return await API.get("/projects");
};

export const createProject = async (projectData: any) => {
    return await API.post("/projects", projectData);
};

export const deleteProject = async (id: number | string) => {
    return await API.delete(`/projects/${id}`);
};
