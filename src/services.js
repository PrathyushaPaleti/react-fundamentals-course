export const createUser = async (data) => {
  const response = await fetch("change with your url", {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Network Error");
  }

  return await response.json();
};

export const login = async (data) => {
  // write your code here
  const body = {
    email: data.email,
    password: data.password,
  };

  const response = await fetch("http://localhost:4000/login", {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
    },
  });
  return await response.json();
};

export const getCourses = async () => {
  try {
    const response = await fetch("http://localhost:4000/courses/all", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch courses");
    }

    const coursesList = await response.json();

    return coursesList; // Return fetched courses
  } catch (error) {
    console.error("Error fetching courses:", error);
    throw error; // Re-throw to handle it in the calling function
  }
};

export const getAuthors = async () => {
  try {
    const response = await fetch("http://localhost:4000/authors/all", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch authors");
    }

    const authorsList = await response.json();

    return authorsList; // Return fetched authors
  } catch (error) {
    console.error("Error fetching authors:", error);
    throw error; // Re-throw to handle it in the calling function
  }
};

export const createCourse = async (coursedata) => {
  const body = {
    title: coursedata.title,
    description: coursedata.description,
    duration: coursedata.duration,
    authors: [],
  };

  const res = await fetch("http://localhost:4000/courses/add", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      Authorization: localStorage.getItem("token"),
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error("Failed to create course.");
  }

  // Deserialize the JSON response (await already used here for Promise resolution)
  const createCourseList = await res.json();

  // Return the resolved response, no need to use await here
  return createCourseList;
};

// export const getCurrentUser = async () => {
//   // write your code here
//   return await response.json();
// };

// export const updateCourseService = async () => {
//   // write your code here
//   return await response.json();
// };

// export const logout = async () => {
//   // write your code here
//   return await response.json();
// };

// export const deleteCourseService = async () => {
//   // write your code here
//   return await response.json();
// };

// export const createCourse = async () => {
//   // write your code here
//   return await response.json();
// };

// export const createAuthor = async () => {
//   // write your code here
//   return await response.json();
// };
