<template>
	<div class="FB-Loading-Card white">
		<div></div>
		<div></div>
		<div></div>
		<div></div>
	</div>
</template>
<script>

</script>
<style scoped>

.FB-Loading-Card{
  height: 150px ! important;
  width: 100% ! important;
  padding: 12px ! important;
  border-radius: 8px ! important;
}



/* FB Loading - First Row */
.FB-Loading-Card > div > div:nth-child(2), 
/* FB Loading - Second Row */
.FB-Loading-Card > div > div:nth-child(3), 
/* FB Loading - Third Row */
.FB-Loading-Card > div:nth-child(2), 
/* FB Loading - Fourth Row */
.FB-Loading-Card > div:nth-child(3), 
/* FB Loading - Fifth Row */
.FB-Loading-Card > div:nth-child(4){
  position:relative ! important;
  background-color: #CCC ! important;
  height: 6px ! important;
  animation-name: shine ! important;
  animation-duration: 3s ! important;
  animation-iteration-count: infinite ! important;
  animation-timing-function: linear ! important;
}
@keyframes shine {
    from {transition:none;}
    to {background-color:#f6f7f8;transition: all 0.3s ease-out;}
}



/* FB Loading - Third Row */
.FB-Loading-Card > div:nth-child(2){
  left:0px ! important;
  top:0px ! important;
  border-radius: 3px ! important;
  height: 30px ! important;
  width: 80% ! important;
}

/* FB Loading - Fourth Row */
.FB-Loading-Card > div:nth-child(3){
  left:0px ! important;
  top:15px ! important;
  border-radius: 3px ! important;
  height: 30px ! important;
  width: 90% ! important;
}

/* FB Loading - Fifth Row */
.FB-Loading-Card > div:nth-child(4){
  left:0px ! important;
  top:30px ! important;
  border-radius: 3px ! important;
  height: 30px ! important;
  width: 50% ! important;
}
</style>