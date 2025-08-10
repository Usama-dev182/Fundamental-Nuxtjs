<template>

<header class="header">
          <nav>
                    <ul>
                              <li><NuxtLink to="/">Home</NuxtLink></li>
                              <li><NuxtLink to="/products">Products</NuxtLink></li>
                              <li><NuxtLink to="/about">About</NuxtLink></li>
                    </ul>
          </nav>
</header>

   <div><slot /></div>
          </template>

<style scoped>
.header {
  background-color: #000;
  padding: 10px;
  text-align: center;
  height: 30px;
  color: aliceblue  ;
}
</style>
