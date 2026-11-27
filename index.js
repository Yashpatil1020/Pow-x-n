var myPow = function(x, n) {
    if(n<0){
        return 1/ power(x,-n,1);
    }
    return power(x,n,1);
};
var power=function(x,n,ans){
    if(n===0){
        return ans;
    }
    if(n%2!==0){
        ans*=x;
    }
    return power(x*x,Math.floor(n/2),ans);
};