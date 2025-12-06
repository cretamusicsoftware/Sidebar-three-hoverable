// Select the main sidebar element
const sidebar = document.querySelector(".sidebar");

// Select the button that opens the sidebar (hamburger icon)
const sidebarOpenBtn = document.querySelector("#sidebar-open");

// Select the button that closes the sidebar (X icon)
const sidebarCloseBtn = document.querySelector("#sidebar-close");

// Select the lock/unlock icon button
const sidebarLockBtn = document.querySelector("#lock-icon");

// Function to toggle the lock state of the sidebar
const toggleLock = () => {
  // Toggle the "locked" class on the sidebar
  sidebar.classList.toggle("locked");

  // If the sidebar is unlocked
  if (!sidebar.classList.contains("locked")) {
    // Allow sidebar to expand on hover
    sidebar.classList.add("hoverable");

    // Change lock icon to unlocked state
    sidebarLockBtn.classList.replace("bx-lock-alt", "bx-lock-open-alt");
  } else {
    // Disable hover behavior when sidebar is locked
    sidebar.classList.remove("hoverable");

    // Change lock icon back to locked state
    sidebarLockBtn.classList.replace("bx-lock-open-alt", "bx-lock-alt");
  }
};

// Function to hide the sidebar when the mouse leaves it
const hideSidebar = () => {
  // Only hide sidebar if hover behavior is enabled
  if (sidebar.classList.contains("hoverable")) {
    sidebar.classList.add("close");
  }
};

// Function to show the sidebar when the mouse enters it
const showSidebar = () => {
  // Only show sidebar if hover behavior is enabled
  if (sidebar.classList.contains("hoverable")) {
    sidebar.classList.remove("close");
  }
};

// Function to manually toggle sidebar open/close state
const toggleSidebar = () => {
  sidebar.classList.toggle("close");
};

// Check screen size on load
// If screen width is less than 800px, collapse sidebar and remove hover/lock behavior
if (window.innerWidth < 800) {
  sidebar.classList.add("close");
  sidebar.classList.remove("locked");
  sidebar.classList.remove("hoverable");
}

// Add click event to lock/unlock the sidebar
sidebarLockBtn.addEventListener("click", toggleLock);

// Add hover events to show/hide sidebar
sidebar.addEventListener("mouseleave", hideSidebar);
sidebar.addEventListener("mouseenter", showSidebar);

// Add click event to open sidebar (hamburger button)
sidebarOpenBtn.addEventListener("click", toggleSidebar);

// Add click event to close sidebar (close button)
sidebarCloseBtn.addEventListener("click", toggleSidebar);
