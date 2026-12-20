package com.moneynote.career;

import com.moneynote.career.response.DataResponse;
import com.moneynote.career.response.SimpleResponse;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;


@RestController
public class TestController {

    @RequestMapping(method = RequestMethod.GET, value = "/api/version")
    public SimpleResponse handleVersion() {
        return new DataResponse<>(Map.of("version", "0.1.3"));
    }

}
