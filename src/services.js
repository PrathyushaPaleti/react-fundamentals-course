export const createUser = async (data) => {
  const emailbody = {
    name: data.name,
    email: data.email,
    password: data.password,
  };
  const response = await fetch("http://localhost:4000/register", {
    method: "POST",
    body: JSON.stringify(emailbody),
    headers: {
      "Content-Type": "application/json",
    },
  });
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

export const createCourse = async (coursedata, token) => {
  const body = {
    title: coursedata.title,
    description: coursedata.description,
    duration: coursedata.duration,
    authors: [],
  };
  const res = await fetch("http://localhost:4000/courses/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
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

export const getCurrentUser = async (token) => {
  const response = await fetch("http://localhost:4000/users/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`, // Pass the token in the Authorization header
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch user data");
  }

  // Return the user's data
  const userData = await response.json();
  return userData;
};

export const deleteCourseService = async (courseId, token1) => {
  const response = await fetch(`http://localhost:4000/courses/${courseId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token1}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete course");
  }

  return true; // Return success
};

export const createAuthor = async (authorData) => {
  const response = await fetch("http://localhost:4000/authors/add", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(authorData),
  });

  if (!response.ok) {
    throw new Error("Failed to create author");
  }

  return response.json();
};

export const updateCourseService = async (courseData, token) => {
  const response = await fetch(
    `http://localhost:4000/courses/${courseData.id}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(courseData),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update course");
  }

  return response.json();
};

export const logout = async () => {
  const response = await fetch("http://localhost:4000/logout", {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`, // Send the token in the Authorization header
    },
  });

  if (!response.ok) {
    throw new Error("Failed to logout");
  }

  return true; // Logout successful
};
