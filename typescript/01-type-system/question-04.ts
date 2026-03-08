// 🔴 Difficulty: Hard
// Topic: Literal types and narrowing

type Status = 'pending' | 'success' | 'error';

function handleStatus(status: Status) {
  if (status === 'pending') {
    console.log('Loading...');
  } else if (status === 'success') {
    console.log('Done!');
  } else {
    console.log('Failed!');
  }
}

handleStatus('pending');
handleStatus('success');

// Question: What will be logged to the console?
