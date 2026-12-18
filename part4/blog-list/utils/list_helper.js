const dummy = (blogs) => {
  return 1;
};

const totalLikes = (blogs) => {
  return blogs.length === 0
    ? 0
    : blogs.reduce((acc, currBlog) => {
        console.log(acc, currBlog);
        return acc + currBlog.likes;
      }, 0);
};

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) return;

  return blogs.reduce((acc, currBlog) => {
    if (acc.likes >= currBlog.likes) return acc;
    else return currBlog;
  });
};

const mostBlogs = (blogs) => {
  // end case: person with most blogs is determined
  if (blogs.length === 0) blogs;

  const totalPostsPerAuthor = blogs.reduce((acc, curr) => {
    if (!Object.hasOwn(acc, curr.author)) {
      return (acc[curr.author] = 1);
    } else {
      return (acc[curr.author] += 1);
    }
  }, {});

  const authorWithHighestPosts = Object.entries(totalPostsPerAuthor).reduce(
    (acc, curr) => {
      if (acc[1] >= curr[1]) return acc;
      else return curr;
    },
  );

  return {
    author: authorWithHighestPosts[0],
    blogs: authorWithHighestPosts[1],
  };
};

module.exports = { dummy, totalLikes, favoriteBlog, mostBlogs};
