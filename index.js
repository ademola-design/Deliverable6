// DOM Selectors Demo
        document.getElementById('selectById').addEventListener('click', function() {
            const element = document.getElementById('element2');
            highlightElement(element, 'Selected element with ID: element2');
        });
        
        document.getElementById('selectByClass').addEventListener('click', function() {
            const elements = document.getElementsByClassName('element');
            for (let el of elements) {
                highlightElement(el, 'Selected all elements with class: element');
            }
        });
        
        document.getElementById('selectByTag').addEventListener('click', function() {
            const elements = document.getElementsByTagName('div');
            for (let el of elements) {
                if (el.classList.contains('element')) {
                    highlightElement(el, 'Selected div elements with class "element"');
                }
            }
        });
        
        document.getElementById('resetSelectors').addEventListener('click', function() {
            const elements = document.querySelectorAll('.element');
            elements.forEach(el => {
                el.classList.remove('highlight');
            });
            logEvent('All selectors reset');
        });
        
        function highlightElement(element, message) {
            element.classList.add('highlight');
            logEvent(message);
        }
        
        // DOM Events Demo
        const clickableElement = document.getElementById('clickableElement');
        const hoverableElement = document.getElementById('hoverableElement');
        const eventLog = document.getElementById('eventLog');
        
        clickableElement.addEventListener('click', function() {
            this.style.backgroundColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            logEvent('Clicked on clickable element');
        });
        
        hoverableElement.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 0 15px rgba(76, 201, 240, 0.7)';
            logEvent('Mouse over hoverable element');
        });
        
        hoverableElement.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
            logEvent('Mouse out from hoverable element');
        });
        
        document.getElementById('clearLog').addEventListener('click', function() {
            eventLog.innerHTML = '<div class="log-entry">Event log cleared</div>';
        });
        
        function logEvent(message) {
            const timestamp = new Date().toLocaleTimeString();
            const logEntry = document.createElement('div');
            logEntry.className = 'log-entry';
            logEntry.textContent = `[${timestamp}] ${message}`;
            eventLog.prepend(logEntry);
        }
        
        // Callback Functions Demo
        document.getElementById('simpleCallback').addEventListener('click', function() {
            document.getElementById('callbackDemo').textContent = 'Starting simple callback...';
            
            // Simple callback example
            setTimeout(() => {
                document.getElementById('callbackDemo').textContent = 'Simple callback executed after 1 second!';
                document.getElementById('callbackDemo').classList.add('changed');
            }, 1000);
        });
        
        document.getElementById('asyncCallback').addEventListener('click', function() {
            document.getElementById('callbackDemo').textContent = 'Starting async operation...';
            
            // Asynchronous callback example
            simulateAsyncOperation((result) => {
                document.getElementById('callbackDemo').textContent = result;
                document.getElementById('callbackDemo').classList.add('changed');
            });
        });
        
        document.getElementById('callbackChain').addEventListener('click', function() {
            document.getElementById('callbackDemo').textContent = 'Starting callback chain...';
            
            // Callback chain example
            firstStep(() => {
                secondStep(() => {
                    thirdStep(() => {
                        document.getElementById('callbackDemo').textContent = 'Callback chain completed!';
                        document.getElementById('callbackDemo').classList.add('changed');
                    });
                });
            });
        });
        
        function simulateAsyncOperation(callback) {
            setTimeout(() => {
                callback('Async operation completed after 1.5 seconds!');
            }, 1500);
        }
        
        function firstStep(callback) {
            setTimeout(() => {
                document.getElementById('callbackDemo').textContent = 'Step 1 completed...';
                callback();
            }, 500);
        }
        
        function secondStep(callback) {
            setTimeout(() => {
                document.getElementById('callbackDemo').textContent = 'Step 2 completed...';
                callback();
            }, 500);
        }
        
        function thirdStep(callback) {
            setTimeout(() => {
                document.getElementById('callbackDemo').textContent = 'Step 3 completed...';
                callback();
            }, 500);
        }
        
        // Initial log message
        logEvent('Page loaded successfully');