// ============================================
//  JALWA CONNECT - Social Network JS
// ============================================

// ---- DATA ----
const users = [
  { id:1, name:"Alex Johnson", handle:"alexj", avatar:"AJ", grad:"grad-blue", mutual:12, online:true, status:"Active now" },
  { id:2, name:"Sara Ahmed", handle:"saraa", avatar:"SA", grad:"grad-pink", mutual:8, online:true, status:"Active 2m ago" },
  { id:3, name:"Mike Chen", handle:"mikedev", avatar:"MC", grad:"grad-green", mutual:5, online:false, status:"Active 1h ago" },
  { id:4, name:"Priya Patel", handle:"priyap", avatar:"PP", grad:"grad-orange", mutual:15, online:true, status:"Active now" },
  { id:5, name:"James Wilson", handle:"jamesw", avatar:"JW", grad:"grad-blue", mutual:3, online:false, status:"Active 3h ago" },
  { id:6, name:"Luna Park", handle:"lunapark", avatar:"LP", grad:"grad-pink", mutual:9, online:true, status:"Active now" },
  { id:7, name:"Omar Farooq", handle:"omarf", avatar:"OF", grad:"grad-green", mutual:7, online:false, status:"Active yesterday" },
  { id:8, name:"Emily Rose", handle:"emilyr", avatar:"ER", grad:"grad-orange", mutual:11, online:true, status:"Active now" },
];

const postsData = [
  { id:1, userId:1, text:"Just launched my new portfolio website! 🚀 Built with React + Three.js. Check it out and let me know what you think! Drop a ⭐ if you like it.", time:"2 min ago", privacy:"public", likes:142, comments:[], shares:23, liked:false, emoji:"🌐", hasMedia:true, mediaEmoji:"🖥️" },
  { id:2, userId:4, text:"Feeling grateful today 🙏\n\nReminder: Your mental health matters more than your productivity. Take breaks. Rest. You are enough.", time:"15 min ago", privacy:"public", likes:387, comments:[], shares:91, liked:false, feeling:"🙏 grateful" },
  { id:3, userId:2, text:"Hot take: CSS Grid is underrated and everyone should use it more. Fight me. 👊\n\n#WebDev #CSS #Frontend", time:"45 min ago", privacy:"public", likes:256, comments:[], shares:44, liked:false },
  { id:4, userId:6, text:"Just hit 10K followers! Thank you all so much 💜 Never thought I'd be here. Started this journey 2 years ago with zero skills. Consistency is key!", time:"1 hr ago", privacy:"public", likes:1200, comments:[], shares:156, liked:false, hasMedia:true, mediaEmoji:"🎉" },
  { id:5, userId:3, text:"Working late on this new feature... coffee is my best friend right now ☕\n\nAnyone else a night coder? 🌙", time:"2 hr ago", privacy:"friends", likes:89, comments:[], shares:12, liked:false },
];

const notifications = [
  { id:1, icon:"❤️", text:"<strong>Alex Johnson</strong> liked your post", time:"2 min ago", unread:true },
  { id:2, icon:"💬", text:"<strong>Sara Ahmed</strong> commented: \"This is amazing!\"", time:"10 min ago", unread:true },
  { id:3, icon:"👤", text:"<strong>Mike Chen</strong> sent you a friend request", time:"30 min ago", unread:true },
  { id:4, icon:"🔁", text:"<strong>Priya Patel</strong> shared your post", time:"1 hr ago", unread:true },
  { id:5, icon:"🎂", text:"Today is <strong>James Wilson</strong>''s birthday!", time:"2 hr ago", unread:true },
  { id:6, icon:"👥", text:"<strong>Luna Park</strong> accepted your friend request", time:"3 hr ago", unread:false },
];

const conversations = [
  { id:1, userId:1, lastMsg:"Hey! Did you see my new project?", time:"2m", unread:true },
  { id:2, userId:4, lastMsg:"Thanks for the help yesterday 😊", time:"15m", unread:true },
  { id:3, userId:2, lastMsg:"Let''s catch up soon!", time:"1h", unread:false },
  { id:4, userId:6, lastMsg:"Congrats on 10K! 🎉", time:"2h", unread:false },
  { id:5, userId:3, lastMsg:"Night coding session? 🌙", time:"3h", unread:false },
];

const chatMessages = {
  1: [
    { from:"them", text:"Hey Jalwa! How are you doing?", time:"10:30" },
    { from:"me", text:"Doing great! Just working on some projects. You?", time:"10:31" },
    { from:"them", text:"Same! Did you see my new portfolio? Just deployed it 🚀", time:"10:32" },
    { from:"me", text:"Yes! It looks amazing. Love the animations!", time:"10:33" },
    { from:"them", text:"Thanks! It took forever but worth it 😄", time:"10:34" },
  ],
  2: [
    { from:"them", text:"Hey! Thanks for helping me fix that bug yesterday!", time:"Yesterday" },
    { from:"me", text:"No problem! That was a tricky one 😄", time:"Yesterday" },
    { from:"them", text:"You're a lifesaver fr 🙏", time:"Yesterday" },
  ],
};

const stories = [
  { userId:1, emoji:"🌟" }, { userId:4, emoji:"🌸" },
  { userId:2, emoji:"🎵" }, { userId:6, emoji:"🌈" },
  { userId:8, emoji:"🏖️" },
];

const topics = [
  { tag:"#WebDevelopment", count:"24.5K posts" },
  { tag:"#JavaScript", count:"18.2K posts" },
  { tag:"#ReactJS", count:"12.1K posts" },
  { tag:"#AITrends", count:"31.7K posts" },
  { tag:"#TechCareers", count:"9.3K posts" },
];

const feelings = [
  { emoji:"😊", label:"happy" }, { emoji:"😍", label:"loved" }, { emoji:"😂", label:"funny" },
  { emoji:"😎", label:"cool" }, { emoji:"🥳", label:"excited" }, { emoji:"😔", label:"sad" },
  { emoji:"😡", label:"angry" }, { emoji:"😴", label:"tired" }, { emoji:"🤔", label:"thinking" },
  { emoji:"🙏", label:"grateful" },
];

const photos = ["🌅","🏙️","🎨","🌊","🏔️","🌺","🎭","🦁","🌙","🚀","🎸","🍕","🌿","🎯","🦋","🏄"];
const groups = [
  { name:"React Developers", members:"48.2K", emoji:"⚛️", color:"#3b82f6" },
  { name:"UI/UX Designers", members:"32.1K", emoji:"🎨", color:"#ec4899" },
  { name:"Python Lovers", members:"67.5K", emoji:"🐍", color:"#22c55e" },
  { name:"Web3 & Crypto", members:"29.8K", emoji:"🔗", color:"#f59e0b" },
  { name:"Freelancers Hub", members:"41.3K", emoji:"💼", color:"#8b5cf6" },
  { name:"Open Source", members:"55.9K", emoji:"🌐", color:"#06b6d4" },
];
const events = [
  { day:"22", mon:"Jun", title:"React Summit 2026", sub:"Online • 2,400 going" },
  { day:"28", mon:"Jun", title:"CSS Conf", sub:"NYC • 890 going" },
  { day:"5", mon:"Jul", title:"GitHub Universe", sub:"Online • Free" },
];
const exploreItems = [
  { emoji:"💡", title:"Web Dev Tips", desc:"Daily tips and tricks for modern web development", tag:"Technology", bg:"#dbeafe" },
  { emoji:"🎮", title:"Gaming Zone", desc:"Latest gaming news, reviews, and community", tag:"Gaming", bg:"#dcfce7" },
  { emoji:"🎨", title:"Creative Arts", desc:"Discover amazing digital art and creative work", tag:"Art", bg:"#fce7f3" },
  { emoji:"🏃", title:"Fitness Goals", desc:"Workout plans, nutrition tips, and motivation", tag:"Health", bg:"#fff7ed" },
  { emoji:"🌍", title:"Travel Stories", desc:"Explore destinations and travel experiences", tag:"Travel", bg:"#f0fdf4" },
  { emoji:"📚", title:"Book Club", desc:"Monthly reads, reviews, and discussions", tag:"Literature", bg:"#f5f3ff" },
];

let activeChat = null;
let currentTab = "feed";

// ---- INIT ----
window.addEventListener("DOMContentLoaded", () => {
  renderNotifications();
  renderStories();
  renderPosts();
  renderFriendRequests();
  renderFriendSuggestions();
  renderAllFriends();
  renderConversations();
  renderOnlineFriends();
  renderSuggestedMini();
  renderEvents();
  renderTopics();
  renderExplore();
  renderPhotos();
  renderGroups();
  renderProfilePosts();
  renderFeelings();
  bindEvents();
  simulateRealtime();
  setTimeout(() => { document.getElementById("liveBanner").style.display = "flex"; }, 8000);
});

// ==============================
//  RENDER FUNCTIONS
// ==============================

function renderNotifications() {
  const list = document.getElementById("notifList");
  list.innerHTML = notifications.map(n => `
    <div class="notif-item ${n.unread ? "unread" : ""}" data-id="${n.id}">
      <div class="notif-icon">${n.icon}</div>
      <div class="notif-text">
        <div>${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
      ${n.unread ? '<div class="notif-dot"></div>' : ''}
    </div>
  `).join("");
  document.getElementById("notifBadge").textContent = notifications.filter(n => n.unread).length;
}

function renderStories() {
  const list = document.getElementById("storiesList");
  list.innerHTML = stories.map(s => {
    const u = users.find(u => u.id === s.userId);
    return `<div class="story" data-uid="${u.id}">
      <div class="story-thumb story-ring">
        <div class="story-thumb-bg">${s.emoji}</div>
        <div class="avatar av-sm ${u.grad} story-avatar">${u.avatar}</div>
      </div>
      <span>${u.name.split(" ")[0]}</span>
    </div>`;
  }).join("");
  list.querySelectorAll(".story").forEach(el => {
    el.addEventListener("click", () => showToast(`👀 Viewing ${users.find(u=>u.id==el.dataset.uid)?.name}''s story`));
  });
}

function renderPosts(data) {
  const feed = document.getElementById("postsFeed");
  const list = data || postsData;
  feed.innerHTML = list.map(p => {
    const u = users.find(u => u.id === p.userId);
    const commentHTML = p.comments.slice(-2).map(c => `
      <div class="comment-item">
        <div class="avatar av-sm ${c.grad}">${c.avatar}</div>
        <div class="comment-bubble">
          <div class="c-author">${c.author}</div>
          <div class="c-text">${c.text}</div>
          <div class="comment-actions">
            <button>Like</button><button>Reply</button>
          </div>
        </div>
      </div>
    `).join("");
    return `
    <div class="post-card" data-id="${p.id}">
      <div class="post-header">
        <div class="avatar av-md ${u.grad}">${u.avatar}</div>
        <div class="post-header-info">
          <div class="post-author">${u.name} ${p.feeling ? `<span style="font-weight:400">is feeling ${p.feeling}</span>` : ""}</div>
          <div class="post-meta">
            <span>${p.time}</span> •
            <span class="post-privacy">${p.privacy === "public" ? "🌍" : p.privacy === "friends" ? "👥" : "🔒"}</span>
          </div>
        </div>
        <button class="post-menu-btn"><i class="fas fa-ellipsis-h"></i></button>
      </div>
      <div class="post-text">${p.text}</div>
      ${p.hasMedia ? `<div class="post-media"><div style="height:220px;background:linear-gradient(135deg,#8b5cf620,#ec489920);display:flex;align-items:center;justify-content:center;font-size:80px">${p.mediaEmoji||"🖼️"}</div></div>` : ""}
      <div class="post-stats">
        <div class="post-reactions-display">
          <span class="reaction-emoji">❤️</span><span class="reaction-emoji">👍</span><span class="reaction-emoji">😂</span>
          <span>${p.likes} reactions</span>
        </div>
        <div style="display:flex;gap:12px;color:var(--text-muted);font-size:12px">
          <span>${p.comments.length} comments</span>
          <span>${p.shares} shares</span>
        </div>
      </div>
      <div class="post-actions">
        <button class="post-action-btn like-btn ${p.liked ? "liked" : ""}" data-id="${p.id}">
          <i class="${p.liked ? "fas" : "far"} fa-heart"></i> Like
        </button>
        <button class="post-action-btn comment-toggle-btn" data-id="${p.id}">
          <i class="far fa-comment"></i> Comment
        </button>
        <button class="post-action-btn" onclick="sharePost(${p.id})">
          <i class="fas fa-share"></i> Share
        </button>
      </div>
      <div class="post-comments" id="comments-${p.id}" style="display:none">
        ${commentHTML}
        <div class="comment-input-row">
          <div class="avatar av-sm grad-purple">JJ</div>
          <input type="text" placeholder="Write a comment..." id="ci-${p.id}" />
          <button class="comment-send-btn" data-id="${p.id}"><i class="fas fa-paper-plane"></i></button>
        </div>
      </div>
    </div>`;
  }).join("");

  // Like buttons
  feed.querySelectorAll(".like-btn").forEach(btn => {
    btn.addEventListener("click", () => likePost(parseInt(btn.dataset.id)));
  });
  // Comment toggle
  feed.querySelectorAll(".comment-toggle-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const c = document.getElementById("comments-" + btn.dataset.id);
      c.style.display = c.style.display === "none" ? "block" : "none";
      if (c.style.display === "block") c.querySelector("input")?.focus();
    });
  });
  // Send comment
  feed.querySelectorAll(".comment-send-btn").forEach(btn => {
    btn.addEventListener("click", () => addComment(parseInt(btn.dataset.id)));
  });
  feed.querySelectorAll("[id^='ci-']").forEach(inp => {
    inp.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        const id = parseInt(inp.id.replace("ci-", ""));
        addComment(id);
      }
    });
  });
}

function likePost(id) {
  const p = postsData.find(p => p.id === id);
  if (!p) return;
  p.liked = !p.liked;
  p.likes += p.liked ? 1 : -1;
  renderPosts();
  showToast(p.liked ? "❤️ You liked this post" : "💔 Like removed");
}

function addComment(id) {
  const inp = document.getElementById("ci-" + id);
  const text = inp?.value?.trim();
  if (!text) return;
  const p = postsData.find(p => p.id === id);
  if (!p) return;
  p.comments.push({ author:"Jalwa Javed", avatar:"JJ", grad:"grad-purple", text });
  inp.value = "";
  renderPosts();
  const c = document.getElementById("comments-" + id);
  if (c) c.style.display = "block";
  showToast("💬 Comment added!");
}

function sharePost(id) {
  const p = postsData.find(p => p.id === id);
  if (!p) return;
  p.shares++;
  showToast("🔁 Post shared!");
  renderPosts();
}

function renderFriendRequests() {
  const container = document.getElementById("friendRequests");
  const requests = users.slice(0, 3);
  container.innerHTML = requests.map(u => `
    <div class="friend-card">
      <div class="avatar av-lg ${u.grad}">${u.avatar}</div>
      <div class="f-name">${u.name}</div>
      <div class="f-mutual">${u.mutual} mutual friends</div>
      <div class="friend-card-btns">
        <button class="btn-confirm" onclick="acceptFriend('${u.name}')">Confirm</button>
        <button class="btn-decline" onclick="showToast(''Request removed'')">Delete</button>
      </div>
    </div>
  `).join("");
}

function acceptFriend(name) {
  showToast(`✅ You are now friends with ${name}!`);
  document.getElementById("friendBadge").textContent = Math.max(0, parseInt(document.getElementById("friendBadge").textContent) - 1);
}

function renderFriendSuggestions() {
  const container = document.getElementById("friendSuggestions");
  container.innerHTML = users.slice(3).map(u => `
    <div class="friend-card">
      <div class="avatar av-lg ${u.grad}">${u.avatar}</div>
      <div class="f-name">${u.name}</div>
      <div class="f-mutual">${u.mutual} mutual friends</div>
      <div class="friend-card-btns">
        <button class="btn-add-friend" onclick="showToast(''Friend request sent to ${u.name}!'')">Add Friend</button>
      </div>
    </div>
  `).join("");
}

function renderAllFriends() {
  const container = document.getElementById("allFriends");
  container.innerHTML = users.map(u => `
    <div class="friend-card">
      <div class="avatar av-lg ${u.grad}">${u.avatar}</div>
      <div class="f-name">${u.name}</div>
      <div class="f-mutual">@${u.handle}</div>
      <div class="friend-card-btns">
        <button class="btn-confirm" onclick="openChat(${u.id})">Message</button>
      </div>
    </div>
  `).join("");
}

function renderConversations() {
  const container = document.getElementById("convList");
  container.innerHTML = conversations.map(c => {
    const u = users.find(u => u.id === c.userId);
    return `
      <div class="conv-item ${c.unread ? "unread" : ""}" data-uid="${u.id}">
        <div class="avatar av-md ${u.grad}">${u.avatar}</div>
        <div class="conv-info">
          <div class="conv-name">${u.name}</div>
          <div class="conv-preview">${c.lastMsg}</div>
        </div>
        <div class="conv-time">${c.time}</div>
        ${c.unread ? '<div class="conv-unread-dot"></div>' : ""}
      </div>
    `;
  }).join("");
  container.querySelectorAll(".conv-item").forEach(el => {
    el.addEventListener("click", () => openChat(parseInt(el.dataset.uid)));
  });
}

function openChat(userId) {
  activeChat = userId;
  const u = users.find(u => u.id === userId);
  const msgs = chatMessages[userId] || [];
  const win = document.getElementById("chatWindow");
  win.innerHTML = `
    <div class="chat-header">
      <div class="avatar av-md ${u.grad}">${u.avatar}</div>
      <div>
        <div class="chat-name">${u.name}</div>
        <div class="chat-status">${u.status}</div>
      </div>
      <div class="chat-header-btns">
        <button class="icon-btn"><i class="fas fa-phone"></i></button>
        <button class="icon-btn"><i class="fas fa-video"></i></button>
        <button class="icon-btn"><i class="fas fa-info-circle"></i></button>
      </div>
    </div>
    <div class="chat-msgs" id="chatMsgs">
      ${msgs.map(m => `
        <div>
          <div class="msg-bubble ${m.from === "me" ? "msg-outgoing" : "msg-incoming"}">
            ${m.text}
            <div class="msg-time">${m.time}</div>
          </div>
        </div>
      `).join("")}
    </div>
    <div class="chat-input-row">
      <button class="ci-btn"><i class="fas fa-plus"></i></button>
      <button class="ci-btn"><i class="fas fa-image"></i></button>
      <input type="text" id="chatInputField" placeholder="Type a message..." />
      <button class="ci-btn"><i class="fas fa-smile"></i></button>
      <button class="chat-send-btn" id="chatSendBtn"><i class="fas fa-paper-plane"></i></button>
    </div>
  `;
  const msgArea = document.getElementById("chatMsgs");
  if (msgArea) msgArea.scrollTop = msgArea.scrollHeight;
  document.getElementById("chatSendBtn").addEventListener("click", sendMessage);
  document.getElementById("chatInputField").addEventListener("keydown", e => { if (e.key === "Enter") sendMessage(); });
  // switch to messages tab
  switchTab("messages");
}

function sendMessage() {
  const inp = document.getElementById("chatInputField");
  const text = inp?.value?.trim();
  if (!text || !activeChat) return;
  if (!chatMessages[activeChat]) chatMessages[activeChat] = [];
  const now = new Date();
  chatMessages[activeChat].push({ from:"me", text, time: now.getHours()+":"+String(now.getMinutes()).padStart(2,"0") });
  inp.value = "";
  openChat(activeChat);
  // simulate reply
  setTimeout(() => {
    const replies = ["That sounds great! 😊","Totally agree!","Haha nice 😄","Let me check and get back to you","👍","Wow really?","That is amazing!"];
    chatMessages[activeChat].push({ from:"them", text: replies[Math.floor(Math.random()*replies.length)], time: now.getHours()+":"+String(now.getMinutes()).padStart(2,"0") });
    openChat(activeChat);
  }, 1200);
}

function renderOnlineFriends() {
  const online = users.filter(u => u.online);
  document.getElementById("onlineCount").textContent = online.length + " online";
  document.getElementById("onlineFriendsList").innerHTML = online.map(u => `
    <div class="online-friend-item">
      <div class="avatar av-sm ${u.grad}">${u.avatar}</div>
      <div class="online-dot"></div>
      <div>
        <div class="online-name">${u.name}</div>
        <div class="online-status">${u.status}</div>
      </div>
    </div>
  `).join("");
}

function renderSuggestedMini() {
  document.getElementById("suggestedMini").innerHTML = users.slice(0,4).map(u => `
    <div class="suggested-item">
      <div class="avatar av-sm ${u.grad}">${u.avatar}</div>
      <div class="suggested-item-info">
        <div class="s-name">${u.name}</div>
        <div class="s-mutual">${u.mutual} mutual</div>
      </div>
      <button class="btn-follow" onclick="this.classList.toggle(''following'');showToast(this.classList.contains(''following'') ? ''✅ Following ''+''${u.name}'' : ''Unfollowed'')">
        ${true ? "Follow" : "Following"}
      </button>
    </div>
  `).join("");
}

function renderEvents() {
  document.getElementById("eventsList").innerHTML = events.map(e => `
    <div class="event-item">
      <div class="event-date">
        <div class="e-day">${e.day}</div>
        <div class="e-mon">${e.mon}</div>
      </div>
      <div class="event-info">
        <div class="e-title">${e.title}</div>
        <div class="e-sub">${e.sub}</div>
      </div>
    </div>
  `).join("");
}

function renderTopics() {
  document.getElementById("topicList").innerHTML = topics.map(t => `
    <div class="topic-item">
      <span class="topic-tag">${t.tag}</span>
      <span class="topic-count">${t.count}</span>
    </div>
  `).join("");
}

function renderExplore() {
  document.getElementById("exploreGrid").innerHTML = exploreItems.map(e => `
    <div class="explore-card">
      <div class="explore-card-img" style="background:${e.bg}">${e.emoji}</div>
      <div class="explore-card-body">
        <h4>${e.title}</h4>
        <p>${e.desc}</p>
        <span class="explore-card-tag">${e.tag}</span>
      </div>
    </div>
  `).join("");
}

function renderPhotos() {
  document.getElementById("photoGrid").innerHTML = photos.map(p => `
    <div class="photo-item" onclick="showToast(''📷 Photo preview'')">${p}</div>
  `).join("");
}

function renderGroups() {
  document.getElementById("groupsGrid").innerHTML = groups.map(g => `
    <div class="group-card">
      <div class="group-cover" style="background:${g.color}20">${g.emoji}</div>
      <div class="group-body">
        <div class="group-name">${g.name}</div>
        <div class="group-members">👥 ${g.members} members</div>
        <button class="btn-join" onclick="this.textContent=this.textContent===''Join Group''?''✅ Joined'':''Join Group'';showToast(''Joined ''+''${g.name}'')">Join Group</button>
      </div>
    </div>
  `).join("");
}

function renderProfilePosts() {
  const myPosts = postsData.filter(p => p.userId === 1);
  const container = document.getElementById("profilePosts");
  if (!container) return;
  container.innerHTML = myPosts.map(p => `
    <div class="post-card" style="margin-bottom:12px">
      <div class="post-header">
        <div class="avatar av-md grad-purple">JJ</div>
        <div class="post-header-info">
          <div class="post-author">Jalwa Javed</div>
          <div class="post-meta">${p.time} • 🌍</div>
        </div>
      </div>
      <div class="post-text">${p.text}</div>
      <div class="post-stats">
        <span>❤️ ${p.likes}</span>
        <span>💬 ${p.comments.length}</span>
      </div>
    </div>
  `).join("");
}

function renderFeelings() {
  document.getElementById("feelingGrid").innerHTML = feelings.map(f => `
    <button class="feeling-btn" onclick="selectFeeling(''${f.emoji} ${f.label}'')">
      <span>${f.emoji}</span><span>${f.label}</span>
    </button>
  `).join("");
}

function selectFeeling(feeling) {
  document.getElementById("feelingPicker").style.display = "none";
  const ta = document.getElementById("postContent");
  if (!ta.value.includes("feeling")) ta.value += ` — feeling ${feeling}`;
  showToast("Feeling set: " + feeling);
}

// ==============================
//  EVENTS
// ==============================
function bindEvents() {
  // Tab switching - navbar
  document.querySelectorAll(".nav-icon-btn[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-icon-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      switchTab(btn.dataset.tab);
    });
  });

  // Sidebar nav
  document.querySelectorAll(".side-link[data-tab]").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      document.querySelectorAll(".side-link").forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      switchTab(link.dataset.tab);
    });
  });

  // Friend sub-tabs
  document.querySelectorAll(".s-tab[data-stab]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".s-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".stab-content").forEach(c => c.classList.remove("active"));
      document.getElementById("stab-" + btn.dataset.stab)?.classList.add("active");
    });
  });

  // Create post open
  document.getElementById("openPostModal").addEventListener("click", () => openModal("postModal"));
  document.getElementById("openPhotoPost").addEventListener("click", () => { openModal("postModal"); document.getElementById("postContent").placeholder = "Share a photo or video..."; });
  document.getElementById("openFeeling").addEventListener("click", () => {
    openModal("postModal");
    document.getElementById("feelingPicker").style.display = "block";
  });
  document.getElementById("openVideoPost").addEventListener("click", () => openModal("postModal"));
  document.getElementById("openLivePost").addEventListener("click", () => { showToast("🔴 Going live feature coming soon!"); });

  // Close modals
  document.getElementById("closePostModal").addEventListener("click", () => closeModal("postModal"));
  document.getElementById("closeEditModal").addEventListener("click", () => closeModal("editProfileModal"));
  document.getElementById("cancelEdit").addEventListener("click", () => closeModal("editProfileModal"));
  document.getElementById("closeImageViewer").addEventListener("click", () => closeModal("imageViewer"));

  // Click outside modal
  document.querySelectorAll(".modal-overlay").forEach(ov => {
    ov.addEventListener("click", e => { if (e.target === ov) ov.classList.remove("open"); });
  });

  // Submit post
  document.getElementById("submitPost").addEventListener("click", submitPost);

  // Notifications
  document.getElementById("notifBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("notifDropdown").classList.toggle("open");
  });
  document.getElementById("markAllRead").addEventListener("click", () => {
    notifications.forEach(n => n.unread = false);
    renderNotifications();
    showToast("✅ All notifications marked as read");
  });
  document.addEventListener("click", e => {
    if (!e.target.closest("#notifDropdown") && !e.target.closest("#notifBtn")) {
      document.getElementById("notifDropdown").classList.remove("open");
    }
  });

  // Profile edit
  document.getElementById("editProfileBtn")?.addEventListener("click", () => openModal("editProfileModal"));
  document.getElementById("saveProfile").addEventListener("click", () => {
    closeModal("editProfileModal");
    showToast("✅ Profile updated successfully!");
  });

  // Add story
  document.getElementById("addStoryBtn").addEventListener("click", () => showToast("📸 Story feature coming soon!"));

  // Nav search
  document.getElementById("navSearch").addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    if (q) {
      const results = postsData.filter(p => {
        const u = users.find(u => u.id === p.userId);
        return p.text.toLowerCase().includes(q) || u.name.toLowerCase().includes(q);
      });
      renderPosts(results);
      switchTab("feed");
    } else {
      renderPosts();
    }
  });

  // Live banner join
  document.getElementById("liveBanner").addEventListener("click", () => showToast("🔴 Joining live stream..."));
}

function switchTab(name) {
  currentTab = name;
  document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
  document.getElementById("tab-" + name)?.classList.add("active");
  document.querySelectorAll(".side-link").forEach(l => {
    l.classList.toggle("active", l.dataset.tab === name);
  });
}

function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

function submitPost() {
  const text = document.getElementById("postContent").value.trim();
  if (!text) { showToast("❗ Please write something first!"); return; }
  const newPost = {
    id: Date.now(), userId: 0, text,
    time: "Just now", privacy: document.getElementById("privacySelect").value,
    likes: 0, comments: [], shares: 0, liked: false
  };
  // userId 0 = Jalwa
  users.unshift({ id:0, name:"Jalwa Javed", handle:"jalwajaved", avatar:"JJ", grad:"grad-purple" });
  postsData.unshift(newPost);
  users.shift();
  closeModal("postModal");
  document.getElementById("postContent").value = "";
  renderPosts();
  showToast("✅ Post published successfully!");
}

// ==============================
//  REALTIME SIMULATION
// ==============================
function simulateRealtime() {
  // Random like increments
  setInterval(() => {
    const p = postsData[Math.floor(Math.random() * postsData.length)];
    if (p && Math.random() > 0.5) {
      p.likes += Math.floor(Math.random() * 3) + 1;
      renderPosts();
    }
  }, 8000);

  // New notification
  setInterval(() => {
    const msgs = [
      "❤️ <strong>Alex Johnson</strong> liked your photo",
      "💬 <strong>Sara Ahmed</strong> replied to your comment",
      "👤 <strong>Omar Farooq</strong> sent a friend request",
      "🔔 <strong>Luna Park</strong> mentioned you in a post",
    ];
    const newNotif = {
      id: Date.now(), icon: "🔔",
      text: msgs[Math.floor(Math.random() * msgs.length)],
      time: "Just now", unread: true
    };
    notifications.unshift(newNotif);
    if (notifications.length > 10) notifications.pop();
    renderNotifications();
    const badge = document.getElementById("notifBadge");
    badge.textContent = parseInt(badge.textContent || 0) + 1;
  }, 15000);
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2800);
}

// ==============================
//  RENDER FUNCTIONS
// ==============================

function renderNotifications() {
  const list = document.getElementById('notifList');
  list.innerHTML = notifications.map(n => `
    <div class="notif-item ${n.unread ? 'unread' : ''}">
      <div class="notif-icon">${n.icon}</div>
      <div class="notif-text">
        <div>${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
      ${n.unread ? '<div class="notif-dot"></div>' : ''}
    </div>
  `).join('');
}

function renderStories() {
  const list = document.getElementById('storiesList');
  list.innerHTML = stories.map(s => {
    const u = users.find(u => u.id === s.userId);
    return `
      <div class="story">
        <div class="story-thumb story-ring">
          <div class="story-thumb-bg">${s.emoji}</div>
          <div class="avatar av-sm ${u.grad} story-avatar">${u.avatar}</div>
        </div>
        <span>${u.name.split(' ')[0]}</span>
      </div>`;
  }).join('');
}

function renderPosts(container = 'postsFeed', data = postsData) {
  const feed = document.getElementById(container);
  feed.innerHTML = data.map(p => {
    const u = users.find(u => u.id === p.userId);
    return `
    <div class="post-card" id="post-${p.id}">
      <div class="post-header">
        <div class="avatar av-md ${u.grad}">${u.avatar}</div>
        <div class="post-header-info">
          <div class="post-author">${u.name} ${p.feeling ? '<span style="color:var(--text-secondary);font-weight:400">is feeling ${p.feeling}</span>' : ''}</div>
          <div class="post-meta">
            <span>${p.time}</span> •
            <span class="post-privacy">${p.privacy === 'public' ? '🌍' : p.privacy === 'friends' ? '👥' : '🔒'}</span>
          </div>
        </div>
        <button class="post-menu-btn"><i class="fas fa-ellipsis-h"></i></button>
      </div>
      <div class="post-text">${p.text}</div>
      ${p.hasMedia ? `<div class="post-media"><div style="background:linear-gradient(135deg,#1e1b4b,#4c1d95);height:220px;display:flex;align-items:center;justify-content:center;font-size:80px">${p.mediaEmoji}</div></div>` : ''}
      <div class="post-stats">
        <div class="post-reactions-display">
          <span class="reaction-emoji">❤️</span>
          <span class="reaction-emoji">👍</span>
          <span class="reaction-emoji">😮</span>
          <span id="like-count-${p.id}">${p.likes.toLocaleString()} likes</span>
        </div>
        <span>${p.comments.length} comments • ${p.shares} shares</span>
      </div>
      <div class="post-actions">
        <button class="post-action-btn ${p.liked ? 'liked' : ''}" onclick="toggleLike(${p.id})">
          <i class="${p.liked ? 'fas' : 'far'} fa-heart"></i> Like
        </button>
        <button class="post-action-btn" onclick="toggleComments(${p.id})">
          <i class="far fa-comment"></i> Comment
        </button>
        <button class="post-action-btn" onclick="sharePost(${p.id})">
          <i class="fas fa-share"></i> Share
        </button>
      </div>
      <div class="post-comments" id="comments-${p.id}" style="display:none">
        <div class="comment-input-row">
          <div class="avatar av-sm grad-purple">JJ</div>
          <input type="text" placeholder="Write a comment..." id="commentInput-${p.id}" onkeydown="if(event.key==='Enter') addComment(${p.id})"/>
          <button class="comment-send-btn" onclick="addComment(${p.id})"><i class="fas fa-paper-plane"></i></button>
        </div>
        <div id="commentsList-${p.id}">
          ${renderComments(p.comments)}
        </div>
      </div>
    </div>`;
  }).join('');
}

function renderComments(comments) {
  if (!comments.length) return '';
  return comments.map(c => `
    <div class="comment-item">
      <div class="avatar av-sm grad-purple">JJ</div>
      <div class="comment-bubble">
        <div class="c-author">${c.author}</div>
        <div class="c-text">${c.text}</div>
        <div class="comment-actions">
          <button>Like</button>
          <button>Reply</button>
          <span style="color:var(--text-muted);font-size:11px">${c.time}</span>
        </div>
      </div>
    </div>`).join('');
}

function renderFriendRequests() {
  const reqs = users.slice(0, 3);
  document.getElementById('friendRequests').innerHTML = reqs.map(u => `
    <div class="friend-card">
      <div class="avatar av-lg ${u.grad}">${u.avatar}</div>
      <div class="f-name">${u.name}</div>
      <div class="f-mutual">${u.mutual} mutual friends</div>
      <div class="friend-card-btns">
        <button class="btn-confirm" onclick="acceptRequest(this,'${u.name}')">Confirm</button>
        <button class="btn-decline" onclick="this.closest('.friend-card').remove()">Delete</button>
      </div>
    </div>`).join('');
}

function renderFriendSuggestions() {
  document.getElementById('friendSuggestions').innerHTML = users.slice(3).map(u => `
    <div class="friend-card">
      <div class="avatar av-lg ${u.grad}">${u.avatar}</div>
      <div class="f-name">${u.name}</div>
      <div class="f-mutual">${u.mutual} mutual friends</div>
      <div class="friend-card-btns">
        <button class="btn-add-friend" onclick="addFriend(this,'${u.name}')"><i class="fas fa-user-plus"></i> Add Friend</button>
      </div>
    </div>`).join('');
}

function renderAllFriends() {
  document.getElementById('allFriends').innerHTML = users.map(u => `
    <div class="friend-card">
      <div class="avatar av-lg ${u.grad}">${u.avatar}</div>
      <div class="f-name">${u.name}</div>
      <div class="f-mutual">@${u.handle}</div>
      <div class="friend-card-btns">
        <button class="btn-add-friend" onclick="openChat(${u.id})"><i class="fas fa-comment"></i> Message</button>
      </div>
    </div>`).join('');
}

function renderConversations() {
  document.getElementById('convList').innerHTML = conversations.map(c => {
    const u = users.find(u => u.id === c.userId);
    return `
    <div class="conv-item ${c.unread ? 'unread' : ''}" onclick="openChat(${u.id})">
      <div class="avatar av-md ${u.grad}">${u.avatar}</div>
      <div class="conv-info">
        <div class="conv-name">${u.name}</div>
        <div class="conv-preview">${c.lastMsg}</div>
      </div>
      <div class="conv-time">${c.time}</div>
      ${c.unread ? '<div class="conv-unread-dot"></div>' : ''}
    </div>`;
  }).join('');
}

function renderOnlineFriends() {
  const online = users.filter(u => u.online);
  document.getElementById('onlineCount').textContent = online.length + ' online';
  document.getElementById('onlineFriendsList').innerHTML = online.map(u => `
    <div class="online-friend-item">
      <div class="avatar av-sm ${u.grad}" style="position:relative">${u.avatar}</div>
      <div class="online-dot"></div>
      <div>
        <div class="online-name">${u.name}</div>
        <div class="online-status">${u.status}</div>
      </div>
    </div>`).join('');
}

function renderSuggestedMini() {
  document.getElementById('suggestedMini').innerHTML = users.slice(0, 4).map(u => `
    <div class="suggested-item">
      <div class="avatar av-sm ${u.grad}">${u.avatar}</div>
      <div class="suggested-item-info">
        <div class="s-name">${u.name}</div>
        <div class="s-mutual">${u.mutual} mutual friends</div>
      </div>
      <button class="btn-follow" onclick="toggleFollow(this)">Follow</button>
    </div>`).join('');
}

function renderEvents() {
  document.getElementById('eventsList').innerHTML = events.map(e => `
    <div class="event-item">
      <div class="event-date">
        <div class="e-day">${e.day}</div>
        <div class="e-mon">${e.mon}</div>
      </div>
      <div class="event-info">
        <div class="e-title">${e.title}</div>
        <div class="e-sub">${e.sub}</div>
      </div>
    </div>`).join('');
}

function renderTopics() {
  document.getElementById('topicList').innerHTML = topics.map(t => `
    <div class="topic-item">
      <span class="topic-tag">${t.tag}</span>
      <span class="topic-count">${t.count}</span>
    </div>`).join('');
}

function renderExplore() {
  document.getElementById('exploreGrid').innerHTML = exploreItems.map(e => `
    <div class="explore-card">
      <div class="explore-card-img" style="background:${e.bg}">${e.emoji}</div>
      <div class="explore-card-body">
        <h4>${e.title}</h4>
        <p>${e.desc}</p>
        <span class="explore-card-tag">${e.tag}</span>
      </div>
    </div>`).join('');
}

function renderPhotos() {
  document.getElementById('photoGrid').innerHTML = photos.map(p => `
    <div class="photo-item" onclick="viewPhoto('${p}')">${p}</div>`).join('');
}

function renderGroups() {
  document.getElementById('groupsGrid').innerHTML = groups.map(g => `
    <div class="group-card">
      <div class="group-cover" style="background:linear-gradient(135deg,${g.color}22,${g.color}44)">${g.emoji}</div>
      <div class="group-body">
        <div class="group-name">${g.name}</div>
        <div class="group-members"><i class="fas fa-users"></i> ${g.members} members</div>
        <button class="btn-join" onclick="joinGroup(this,'${g.name}')">Join Group</button>
      </div>
    </div>`).join('');
}

function renderProfilePosts() {
  renderPosts('profilePosts', postsData.slice(0, 3));
}

function renderFeelings() {
  document.getElementById('feelingGrid').innerHTML = feelings.map(f => `
    <div class="feeling-btn" onclick="selectFeeling('${f.emoji}','${f.label}')">
      <span>${f.emoji}</span><span>${f.label}</span>
    </div>`).join('');
}

// ==============================
//  ACTIONS
// ==============================

function toggleLike(postId) {
  const p = postsData.find(p => p.id === postId);
  if (!p) return;
  p.liked = !p.liked;
  p.likes += p.liked ? 1 : -1;
  const btn = document.querySelector(`#post-${postId} .post-action-btn`);
  btn.classList.toggle('liked', p.liked);
  btn.innerHTML = `<i class="${p.liked ? 'fas' : 'far'} fa-heart"></i> Like`;
  document.getElementById(`like-count-${postId}`).textContent = p.likes.toLocaleString() + ' likes';
  if (p.liked) showToast('❤️ You liked this post!');
}

function toggleComments(postId) {
  const el = document.getElementById(`comments-${postId}`);
  el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function addComment(postId) {
  const input = document.getElementById(`commentInput-${postId}`);
  const text = input.value.trim();
  if (!text) return;
  const p = postsData.find(p => p.id === postId);
  p.comments.push({ author: 'Jalwa Javed', text, time: 'Just now' });
  document.getElementById(`commentsList-${postId}`).innerHTML = renderComments(p.comments);
  input.value = '';
  showToast('💬 Comment posted!');
}

function sharePost(postId) {
  const p = postsData.find(p => p.id === postId);
  p.shares++;
  showToast('🔁 Post shared!');
}

function acceptRequest(btn, name) {
  btn.closest('.friend-card').remove();
  showToast('✅ You are now friends with ' + name + '!');
  const badge = document.getElementById('friendBadge');
  const cur = parseInt(badge.textContent);
  if (cur > 1) badge.textContent = cur - 1;
  else badge.style.display = 'none';
}

function addFriend(btn, name) {
  btn.textContent = '✓ Request Sent';
  btn.disabled = true;
  btn.style.opacity = '0.6';
  showToast('👤 Friend request sent to ' + name + '!');
}

function toggleFollow(btn) {
  const following = btn.classList.toggle('following');
  btn.textContent = following ? '✓ Following' : 'Follow';
  showToast(following ? '✅ Following!' : 'Unfollowed');
}

function joinGroup(btn, name) {
  btn.textContent = '✓ Joined';
  btn.style.background = 'var(--accent)';
  btn.style.color = 'white';
  showToast('�� Joined ' + name + '!');
}

function viewPhoto(emoji) {
  document.getElementById('imgDisplay').innerHTML = emoji;
  document.getElementById('imageViewer').classList.add('open');
}

function openChat(userId) {
  activeChat = userId;
  const u = users.find(u => u.id === userId);
  const msgs = chatMessages[userId] || [];
  switchTab('messages');
  const chatWindow = document.getElementById('chatWindow');
  chatWindow.innerHTML = `
    <div class="chat-header">
      <div class="avatar av-md ${u.grad}">${u.avatar}</div>
      <div>
        <div class="chat-name">${u.name}</div>
        <div class="chat-status">${u.online ? '● Active now' : '● ' + u.status}</div>
      </div>
      <div class="chat-header-btns">
        <button class="icon-btn"><i class="fas fa-phone"></i></button>
        <button class="icon-btn"><i class="fas fa-video"></i></button>
        <button class="icon-btn"><i class="fas fa-info-circle"></i></button>
      </div>
    </div>
    <div class="chat-msgs" id="chatMsgs">
      ${msgs.map(m => `
        <div>
          <div class="msg-bubble ${m.from === 'me' ? 'msg-outgoing' : 'msg-incoming'}">${m.text}
            <div class="msg-time">${m.time}</div>
          </div>
        </div>`).join('')}
    </div>
    <div class="chat-input-row">
      <button class="ci-btn"><i class="fas fa-image"></i></button>
      <button class="ci-btn"><i class="fas fa-smile"></i></button>
      <input type="text" placeholder="Type a message..." id="chatInput" onkeydown="if(event.key==='Enter') sendMessage(${userId})"/>
      <button class="chat-send-btn" onclick="sendMessage(${userId})"><i class="fas fa-paper-plane"></i></button>
    </div>`;
  document.querySelectorAll('.conv-item').forEach(c => c.classList.remove('active'));
}

function sendMessage(userId) {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  if (!chatMessages[userId]) chatMessages[userId] = [];
  chatMessages[userId].push({ from: 'me', text, time: 'Now' });
  const msgs = document.getElementById('chatMsgs');
  const div = document.createElement('div');
  div.innerHTML = `<div class="msg-bubble msg-outgoing">${text}<div class="msg-time">Now</div></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  input.value = '';
  // Simulate reply
  setTimeout(() => {
    const replies = ['😊 Thanks!', 'That sounds great!', 'Totally agree!', 'Haha yes! 😄', 'Cool! 👍', 'Let me check on that...'];
    const reply = replies[Math.floor(Math.random() * replies.length)];
    chatMessages[userId].push({ from: 'them', text: reply, time: 'Now' });
    const d = document.createElement('div');
    d.innerHTML = `<div class="msg-bubble msg-incoming">${reply}<div class="msg-time">Now</div></div>`;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }, 1200);
}

function selectFeeling(emoji, label) {
  document.getElementById('postContent').value += ` ${emoji} Feeling ${label}`;
  document.getElementById('feelingPicker').style.display = 'none';
  showToast(emoji + ' Feeling ' + label + ' added!');
}

function submitPost() {
  const text = document.getElementById('postContent').value.trim();
  if (!text) { showToast('⚠️ Write something first!'); return; }
  const privacy = document.getElementById('privacySelect').value;
  const newPost = {
    id: postsData.length + 1, userId: 0,
    text, time: 'Just now', privacy,
    likes: 0, comments: [], shares: 0, liked: false
  };
  postsData.unshift(newPost);
  renderPosts();
  document.getElementById('postModal').classList.remove('open');
  document.getElementById('postContent').value = '';
  showToast('✅ Post published!');
}

function simulateRealtime() {
  setInterval(() => {
    const actions = [
      '❤️ <strong>Sara Ahmed</strong> liked your post',
      '💬 <strong>Alex Johnson</strong> commented on your post',
      '👤 <strong>Luna Park</strong> sent you a friend request',
      '🔁 <strong>Mike Chen</strong> shared your post',
    ];
    const msg = actions[Math.floor(Math.random() * actions.length)];
    notifications.unshift({ id: Date.now(), icon: '🔔', text: msg, time: 'Just now', unread: true });
    renderNotifications();
    const badge = document.getElementById('notifBadge');
    badge.textContent = parseInt(badge.textContent) + 1;
  }, 15000);
}

// ==============================
//  TAB SWITCHING & EVENTS
// ==============================

function switchTab(name) {
  currentTab = name;
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  const el = document.getElementById('tab-' + name);
  if (el) el.classList.add('active');
  document.querySelectorAll('.nav-icon-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.side-link').forEach(l => l.classList.toggle('active', l.dataset.tab === name));
}

function bindEvents() {
  // Nav tabs
  document.querySelectorAll('.nav-icon-btn[data-tab], .side-link[data-tab]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); switchTab(el.dataset.tab); });
  });

  // Notifications
  document.getElementById('notifBtn').addEventListener('click', () => {
    document.getElementById('notifDropdown').classList.toggle('open');
  });
  document.getElementById('markAllRead').addEventListener('click', () => {
    notifications.forEach(n => n.unread = false);
    renderNotifications();
    document.getElementById('notifBadge').style.display = 'none';
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('#notifBtn') && !e.target.closest('#notifDropdown'))
      document.getElementById('notifDropdown').classList.remove('open');
  });

  // Create Post
  document.getElementById('openPostModal').addEventListener('click', () => {
    document.getElementById('postModal').classList.add('open');
    setTimeout(() => document.getElementById('postContent').focus(), 100);
  });
  document.querySelectorAll('#openPhotoPost,#openVideoPost,#openLivePost,#openFeeling').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('postModal').classList.add('open');
    });
  });
  document.getElementById('openFeeling').addEventListener('click', () => {
    document.getElementById('feelingPicker').style.display = 'block';
  });
  document.getElementById('closePostModal').addEventListener('click', () => {
    document.getElementById('postModal').classList.remove('open');
  });
  document.getElementById('submitPost').addEventListener('click', submitPost);

  // Add Story
  document.getElementById('addStoryBtn').addEventListener('click', () => showToast('📸 Story feature coming soon!'));

  // Section tabs (Friends)
  document.querySelectorAll('.s-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.s-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.stab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('stab-' + tab.dataset.stab).classList.add('active');
    });
  });

  // Edit Profile
  document.getElementById('editProfileBtn').addEventListener('click', () => {
    document.getElementById('editProfileModal').classList.add('open');
  });
  document.getElementById('closeEditModal').addEventListener('click', () => {
    document.getElementById('editProfileModal').classList.remove('open');
  });
  document.getElementById('cancelEdit').addEventListener('click', () => {
    document.getElementById('editProfileModal').classList.remove('open');
  });
  document.getElementById('saveProfile').addEventListener('click', () => {
    document.getElementById('editProfileModal').classList.remove('open');
    showToast('✅ Profile updated!');
  });

  // Image Viewer close
  document.getElementById('closeImageViewer').addEventListener('click', () => {
    document.getElementById('imageViewer').classList.remove('open');
  });
  document.getElementById('imageViewer').addEventListener('click', e => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('open');
  });

  // Close modals on overlay click
  document.getElementById('postModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('open');
  });

  // Nav search
  document.getElementById('navSearch').addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    if (!q) return;
    const results = postsData.filter(p => p.text.toLowerCase().includes(q));
    if (results.length) { renderPosts('postsFeed', results); switchTab('feed'); }
  });

  // Settings
  document.getElementById('settingsBtn').addEventListener('click', () => showToast('⚙️ Settings coming soon!'));
  document.getElementById('navProfileBtn').addEventListener('click', () => switchTab('profile'));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.innerHTML = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}
