<template>
  <div class="app-shell">
    <aside class="app-side">
      <h1 class="app-title">刊物编发台</h1>
      <nav class="nav-list">
        <RouterLink v-for="item in navItems" :key="item.path" :to="item.path" class="nav-item">
          {{ item.label }}
        </RouterLink>
      </nav>
    </aside>
    <main class="app-main">
      <header class="app-head">
        <span class="head-desc">学术刊物编辑部管理投稿与审稿，核对刊期与页码后保存可重新打开。</span>
      </header>
      <RouterView :key="$route.path" />
    </main>
  </div>
</template>

<script setup lang="ts">
const navItems = [{ label: "运营概览", path: "/" }, { label: "投稿登记", path: "/submission" }, { label: "同行评审", path: "/peerreview" }, { label: "审稿人库", path: "/reviewer" }, { label: "修回记录", path: "/revision" }, { label: "编委决议", path: "/decision" }, { label: "文字编辑", path: "/copyedit" }, { label: "排版校样", path: "/typesetting" }, { label: "封面设计", path: "/cover" }, { label: "ISSN登记", path: "/issn" }, { label: "刊期编排", path: "/issueplan" }, { label: "页码预算", path: "/pagebudget" }, { label: "伦理审查", path: "/ethics" }, { label: "查重检测", path: "/plagiarism" }, { label: "作者通讯", path: "/authorcomm" }, { label: "订阅清单", path: "/subscribe" }, { label: "印务登记", path: "/printorder" }, { label: "数字发行", path: "/digital" }, { label: "归档索引", path: "/indexing" }]
</script>
